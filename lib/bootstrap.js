// SPDX-License-Identifier: GPL-3.0-or-later
/*
 * Copyright 2026, 2027 Jiamu Sun <39@barroit.sh>
 */

#include "code.h"
#include "event.h"
	 './event.pp'
#include "git.h"
	 './git.pp'

const cmds = [
#include "generated/cmdlist.h"
]

async function add_cmd([ name, module ])
{
	const { exec } = await module

	code_cmd_add(name, exec)
}

async function test()
{
	const cwd = code_workspace.workspaceFolders?.[0]?.uri.fsPath
	const st = await git_stat(cwd)

	console.log(st)
}

export async function activate(ctx)
{
	let cmd

	for (cmd of cmds)
		add_cmd(cmd)

	test()
}
