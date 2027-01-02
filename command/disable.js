// SPDX-License-Identifier: GPL-3.0-or-later
/*
 * Copyright 2026, 2027 Jiamu Sun <39@barroit.sh>
 */

#include "event.h"
	 '../lib/event.pp'
#include "ipc.h"
	 '../lib/ipc.pp'
#include "presence.h"
	 '../lib/presence.pp'

export function exec(ctx)
{
	ctx.workspaceState.update('disabled', 1)

	event_pause()
	presence_reset()
	ipc_stop()
}
