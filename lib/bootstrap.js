// SPDX-License-Identifier: GPL-3.0-or-later
/*
 * Copyright 2026, 2027 Jiamu Sun <39@barroit.sh>
 */

#include "code.h"
#include "event.h"
	 './event.pp'
#include "ipc.h"
	 './ipc.pp'
#include "presence.h"
	 './presence.pp'

const cmds = [
#include "generated/cmdlist.h"
]

async function add_cmd(ctx, [ name, module ])
{
	const { exec } = await module
	const cmd = exec.bind(NULL, ctx)

	code_cmd_add(name, cmd)
}

function connect_cb()
{
	if (code_focused)
		event_resume()
}

function disconnect_cb()
{
	event_pause()
	presence_reset()
}

function focus_cb(state)
{
	if (state.focused) {
		if (ipc_connected)
			event_resume()
	} else {
		event_pause()
		presence_reset()
	}
}

export function activate(ctx)
{
	const disabled = ctx.workspaceState.get('disabled')
	let cmd

	for (cmd of cmds)
		add_cmd(ctx, cmd)

	ipc_set_ops(connect_cb, disconnect_cb)
	code_on_focus(focus_cb)
	presence_start()

	if (!disabled)
		ipc_start()
}
