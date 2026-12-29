/* SPDX-License-Identifier: GPL-3.0-or-later */
/*
 * Copyright 2026 Jiamu Sun <39@barroit.sh>
 */

const cmdtab = [
#include "generated/cmdtab.h"
]

export async function activate(ctx)
{
	let ent

	for (ent of cmdtab) {
		console.log(ent.filename)
	}
}
