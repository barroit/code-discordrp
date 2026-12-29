// SPDX-License-Identifier: GPL-3.0-or-later
/*
 * Copyright 2026 Jiamu Sun <39@barroit.sh>
 */

#include "code.h"

const cmds = [
#include "generated/cmdlist.h"
]

async function add_cmd([ name, module ])
{
	const { exec } = await module

	code_cmd_add(name, exec)
}

export async function activate(ctx)
{
	let cmd

	for (cmd of cmds)
		add_cmd(cmd)
}
