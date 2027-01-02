// SPDX-License-Identifier: GPL-3.0-or-later
/*
 * Copyright 2027 Jiamu Sun <39@barroit.sh>
 */

#define __presence_module
#include "presence.h"

#include "cdn.h"
#include "code.h"
#include "event.h"
	 './event.pp'
#include "git.h"
	 './git.pp'
#include "ipc.h"
	 './ipc.pp'

#define STAT_MSEC 2000

import { basename, dirname, isAbsolute as is_absname } from 'node:path'
import { isDeepStrictEqual as deep_equal } from 'node:util'

const icomap = {
#include "generated/icomap.h"
}

const presence_ctx = {
	timer: EVENT_SRC_INIT,
	prev: NULL,
	born: performance.now(),
}

function get_cwd()
{
	/*
	 * Empty window or empty workspaceFolders.
	 */
	if (!code_ws_roots || !code_ws_roots.length)
		return NULL

	/*
	 * Single-folder workspace.
	 */
	if (code_ws_roots.length == 1)
		return code_ws_roots[0].uri.fsPath

	/*
	 * Untitled multi-root workspace.
	 */
	if (code_ws_file.scheme == 'untitled')
		return NULL

	/*
	 * Saved multi-root workspace.
	 */
	return dirname(code_ws_file.fsPath)
}

function format_head(activity, st)
{
	let branch = st.head.branch

	if (!branch) {
		if (st.progress.active & GIT_REBASING)
			branch = st.progress.rebase.branch
		if (!branch && st.progress.active & GIT_BISECTING)
			branch = st.progress.bisect.branch
	}

	if (branch)
		activity.details += `on ${branch}`
	else if (st.head.type == GIT_UNBORN)
		activity.details += 'unborn branch'
	else
		activity.details += `at ${st.head.oid}`
}

function format_progress(activity, progress)
{
	if (progress.active & GIT_REBASING) {
		const { step, total } = progress.rebase

		activity.state = 'rebasing'
		activity.party = { id: 'miku', size: [ step, total ] }
	} else if (progress.active & GIT_APPLYING) {
		const { step, total } = progress.apply

		if (total > 1)
			activity.state = 'applying patches'
		else
			activity.state = 'applying patch'
		activity.party = { id: 'miku', size: [ step, total ] }
	} else if (progress.active & GIT_MERGING) {
		const count = progress.merge.oids.length

		if (count > 1)
			activity.state = `merging ${count} commits`
		else
			activity.state = `merging ${progress.merge.oids[0]}`
	} else if (progress.active & GIT_CHERRYPICKING) {
		const { oid, remaining } = progress.cherrypick

		if (remaining > 1)
			activity.state = `cherry-picking ${oid} (${remaining})`
		else
			activity.state = `cherry-picking ${oid}`
	} else if (progress.active & GIT_REVERTING) {
		const { oid, remaining } = progress.revert

		if (remaining > 1)
			activity.state = `reverting ${oid} (${remaining})`
		else
			activity.state = `reverting ${oid}`
	} else if (progress.active & GIT_BISECTING) {
		activity.state = 'bisecting'
	}
}

async function read_activity_git(activity)
{
	const cwd = get_cwd()

	if (cwd) {
		const st = await git_stat(cwd)

		if (st) {
			activity.details = `${st.repo} | `
			format_head(activity, st)

			if (st.progress.active) {
				format_progress(activity, st.progress)
				activity.assets = {
					large_image: CDN_ICONS + 'git.png',
				}
			}
		}
	}
}

function find_icon(__name, lang)
{
	const name = __name.toLowerCase()
	let suffix

	if (icomap[name])
		return icomap[name]

	suffix = name.split('.').at(-1)
	if (icomap[suffix])
		return icomap[suffix]

	if (icomap[lang])
		return icomap[lang]

	return 'document'
}

function read_activity_code(activity)
{
	let icon = 'vscode'

	if (code_editor) {
		let file = code_rel_path(code_editor.document.uri, 0)
		const line = code_editor.selection.active.line + 1
		const lang = code_editor.document.languageId
		const name = basename(file)

		if (is_absname(file))
			file = name

		icon = find_icon(name, lang)
		activity.state = `at ${file}:${line}`
	}

	activity.assets = {
		large_image: CDN_ICONS + `${icon}.png`,
	}
}

async function read_activity()
{
	const ts = performance.now()
	const passed = ts - presence_ctx.born
	const now = Date.now()
	const start = Math.floor((now - passed) / 1000)
	const activity = {}

	await read_activity_git(activity)
	if (!activity.state)
		read_activity_code(activity)

	activity.timestamps = { start }
	return activity
}

async function timer_cb(src)
{
	const next = await read_activity()
	let stale

	if (!event_timer_valid(src))
		return

	if (presence_ctx.prev) {
		const start = presence_ctx.prev.timestamps.start
		const diff = Math.abs(next.timestamps.start - start)

		if (diff <= 1)
			next.timestamps.start = start
	}

	stale = !deep_equal(presence_ctx.prev, next)
	if (stale) {
		presence_ctx.prev = next
		ipc_presence(next)
	}

	event_timer_advance(src, STAT_MSEC)
}

export function __presence_start()
{
	event_timer_add(presence_ctx.timer, 0, timer_cb, NULL)
}

export function __presence_reset()
{
	presence_ctx.prev = NULL
}
