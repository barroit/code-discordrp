// SPDX-License-Identifier: GPL-3.0-or-later
/*
 * Copyright 2026 Jiamu Sun <39@barroit.sh>
 */

#include "code.h"
#include "event.h"
	 './event.js'

const cmds = [
#include "generated/cmdlist.h"
]

async function add_cmd([ name, module ])
{
	const { exec } = await module

	code_cmd_add(name, exec)
}

function test(src, data)
{
	console.log(Date.now())

	if (data[0]++ < 20)
		event_raw_timer_advance(src, 1000)
}

function start()
{
	const src = EVENT_SRC_INIT
	const data = [ 0 ]

	event_raw_timer_add(src, 1000, test, data)
}

export async function activate(ctx)
{
	let cmd

	for (cmd of cmds)
		add_cmd(cmd)

	start()
}
