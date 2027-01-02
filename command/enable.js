// SPDX-License-Identifier: GPL-3.0-or-later
/*
 * Copyright 2026, 2027 Jiamu Sun <39@barroit.sh>
 */

#include "ipc.h"
	 '../lib/ipc.pp'

export function exec(ctx)
{
	ctx.workspaceState.update('disabled', 0)

	if (!ipc_connecting && !ipc_connected)
		ipc_start()
}
