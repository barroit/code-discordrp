// SPDX-License-Identifier: GPL-3.0-or-later
/*
 * Copyright 2026 Jiamu Sun <39@barroit.sh>
 */

#define __event_module
#include "event.h"

#define EVENT_PAUSED (1 << 0)

import { randomUUID as uuid } from 'node:crypto'

const ctx = {
	state: EVENT_PAUSED,
	pausable: [],
}

#define event_paused (ctx.state & EVENT_PAUSED)

export function __event_raw_timer_add(__src, msec, cb, data)
{
	const now = performance.now()
	const timeout = now + msec
	const src = {
		timeout,
		cb,
		data,
	}

	src.timer = setTimeout(src.cb, msec, src, src.data)
	event_src_of(__src) = src
}

export function __event_raw_timer_advance(src, msec)
{
	const now = performance.now()
	let delay

	src.timeout += msec
	if (src.timeout < now)
		src.timeout = now

	delay = src.timeout - now
	src.timer = setTimeout(src.cb, delay, src, src.data)
}

export function __event_raw_timer_del(src)
{
	clearTimeout(src.timer)
}

export function __event_timer_valid(src)
{
	const alive = !!ctx.pausable.find(__src => __src.id == src.id)

	return !event_paused && alive
}

export function __event_timer_add(__src, msec, cb, data)
{
	const now = performance.now()
	const id = uuid()
	const timeout = now + msec
	const src = {
		id,
		timeout,
		cb,
		data,
	}

	if (!event_paused)
		src.timer = setTimeout(src.cb, msec, src, src.data)

	ctx.pausable.push(src)
	event_src_of(__src) = src
}

export function __event_timer_advance(src, msec)
{
	if (event_timer_valid(src))
		event_raw_timer_advance(src, msec)
}

export function __event_timer_del(src)
{
	const i = ctx.pausable.findIndex(__src => __src.id == src.id)

	clearTimeout(src.timer)

	if (i != -1)
		ctx.pausable.splice(i, 1)
}

export function __event_pause()
{
	let src

	ctx.state |= EVENT_PAUSED

	for (src of ctx.pausable)
		clearTimeout(src.timer)
}

export function __event_resume()
{
	const pausable = ctx.pausable
	let src

	ctx.state &= ~EVENT_PAUSED

	ctx.pausable = []
	for (src of pausable) {
		const __src = EVENT_SRC_INIT

		event_timer_add(__src, 0, src.cb, src.data)
	}
}
