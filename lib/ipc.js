// SPDX-License-Identifier: GPL-3.0-or-later
/*
 * Copyright 2026, 2027 Jiamu Sun <39@barroit.sh>
 */

#define __ipc_module
#include "ipc.h"

#include "event.h"
	 './event.pp'

/*
 * https://github.com/discord/discord-rpc/blob/master/documentation/hard-mode.md#notes
 */
#define ENDPOINT_MAX 10

/*
 * https://docs.discord.com/developers/topics/rpc
 */
#define OP_HANDSHAKE 0
#define OP_FRAME     1

#define APP_ID '1481891463766999111'

#define RETRY_MSEC 2000

#define RX_RESET 0
#define RX_OP    1
#define RX_DATA  2

import { randomUUID as uuid } from 'node:crypto'
import { connect } from 'node:net'
import { platform, env, pid } from 'node:process'
import { StringDecoder as string_decoder } from 'node:string_decoder'

const {
	TEMP,
	TMP,
	TMPDIR,
	XDG_RUNTIME_DIR,
} = env

const ipc_ctx = {
	state: 0,

	timer: EVENT_SRC_INIT,
	sock: NULL,

	connect_fn: NULL,
	disconnect_fn: NULL,
}

export const __ipc_ctx = ipc_ctx

function probe_sock_dirs()
{
	const cands = []

	if (platform == 'win32')
		return [ '//./pipe' ]

	if (XDG_RUNTIME_DIR) {
		/*
		 * TODO: Support reading sandboxed dirs from config.
		 */
		cands.push(XDG_RUNTIME_DIR)
		cands.push(`${XDG_RUNTIME_DIR}/app/com.discordapp.Discord`)
		cands.push(`${XDG_RUNTIME_DIR}/snap.discord`)
	}

	if (TMPDIR)
		cands.push(TMPDIR)

	if (TMP)
		cands.push(TMP)

	if (TEMP)
		cands.push(TEMP)

	cands.push('/tmp')

	return cands
}

async function connect_sock(path)
{
	let complete
	const done = new Promise(resolve => complete = resolve)
	const sock = connect(path)

	sock.once('connect', complete)
	sock.once('error', complete)

	if (await done instanceof Error) {
		sock.destroy()
	} else {
		sock.off('error', complete)
		return sock
	}
}

async function probe_sock_at(dir)
{
	let i

	for (i = 0; i < ENDPOINT_MAX; i++) {
		const sock = await connect_sock(`${dir}/discord-ipc-${i}`)

		if (sock)
			return sock
	}
}

async function probe_sock()
{
	const cands = probe_sock_dirs()
	let dir

	for (dir of cands) {
		const sock = await probe_sock_at(dir)

		if (sock)
			return sock
	}
}

function encode(op, data)
{
	const str = JSON.stringify(data)
	const len = Buffer.byteLength(str)
	const buf = Buffer.alloc(8 + len)

	buf.writeUInt32LE(op, 0)
	buf.writeUInt32LE(len, 4)
	buf.write(str, 8, len)

	return buf
}

function decode(ctx, sock)
{
	let chunk
	let size
	let payload

	switch (ctx.state) {
	case RX_RESET:
		chunk = sock.read(4)
		if (!chunk)
			return -1

		ctx.op = chunk.readUInt32LE(0)
		ctx.state = RX_OP
	case RX_OP:
		chunk = sock.read(4)
		if (!chunk)
			return -1

		ctx.len = chunk.readUInt32LE(0)
		ctx.state = RX_DATA
	case RX_DATA:
		if (!sock.readableLength)
			return -1

		size = Math.min(sock.readableLength, ctx.len - ctx.off)
		chunk = sock.read(size)
		if (!chunk)
			return -1

		ctx.off += chunk.length
		ctx.str += ctx.dec.write(chunk)

		if (ctx.off != ctx.len)
			return -1

		payload = JSON.parse(ctx.str)

		switch (payload.evt) {
		case 'READY':
			if (ipc_connecting) {
				ipc_ctx.state = IPC_CONNECTED
				ipc_ctx.connect_fn()
			}
			break
		case 'ERROR':
			console.error('rx_cb()', payload.data)
		}

		rx_reset(ctx)
	}

	return 0
}

function rx_init()
{
	const dec = new string_decoder('utf8')
	const ctx = {
		state: RX_RESET,
		str: '',
		op: 0,
		len: 0,
		off: 0,
		dec,
	}

	return ctx
}

function rx_reset(ctx)
{
	ctx.state = RX_RESET
	ctx.str = ''
	ctx.op = 0
	ctx.len = 0
	ctx.off = 0
	ctx.dec.end()
}

function rx_cb(ctx, sock)
{
	while (!decode(ctx, sock));
}

function close_cb()
{
	const connected = ipc_connected

	ipc_ctx.state = IPC_CONNECTING
	event_raw_timer_add(ipc_ctx.timer, RETRY_MSEC, try_connect, NULL)

	if (connected)
		ipc_ctx.disconnect_fn()
}

async function try_connect(src)
{
	const sock = await probe_sock()
	let handshake
	let rx_ctx
	let rx_call

	if (src != event_src_of(ipc_ctx.timer)) {
		if (sock)
			sock.destroy()
		return
	}

	if (!sock) {
		event_raw_timer_advance(src, RETRY_MSEC)
		return
	}

	ipc_ctx.timer = EVENT_SRC_INIT
	ipc_ctx.sock = sock

	rx_ctx = rx_init()
	rx_call = rx_cb.bind(NULL, rx_ctx, sock)

	sock.on('readable', rx_call)
	sock.on('close', close_cb)
	sock.on('error', Function.prototype)

	handshake = encode(OP_HANDSHAKE, { v: 1, client_id: APP_ID })
	sock.write(handshake)
}

export function __ipc_set_ops(connect_cb, disconnect_cb)
{
	ipc_ctx.connect_fn = connect_cb
	ipc_ctx.disconnect_fn = disconnect_cb
}

export function __ipc_start()
{
	ipc_ctx.state = IPC_CONNECTING
	event_raw_timer_add(ipc_ctx.timer, 0, try_connect, NULL)
}

export function __ipc_stop()
{
	const src = event_src_of(ipc_ctx.timer)

	if (src) {
		event_raw_timer_del(src)
		ipc_ctx.timer = EVENT_SRC_INIT
	}

	if (ipc_ctx.sock) {
		ipc_ctx.sock.removeAllListeners()
		ipc_ctx.sock.destroy()
	}

	ipc_ctx.state = 0
}

export function __ipc_presence(activity)
{
	const nonce = uuid()
	const cmd = 'SET_ACTIVITY'
	const args = { pid, activity }
	const buf = encode(OP_FRAME, { cmd, args, nonce })

	if (ipc_connected)
		ipc_ctx.sock.write(buf)
}
