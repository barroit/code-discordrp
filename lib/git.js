// SPDX-License-Identifier: GPL-3.0-or-later
/*
 * Copyright 2027 Jiamu Sun <39@barroit.sh>
 */

#define __git_module
#include "git.h"

import { execFile as __exec_file } from 'node:child_process'
import { readFile as __read_file, stat as __stat } from 'node:fs'
import { promisify } from 'node:util'

const exec_file = promisify(__exec_file)
const read_file = promisify(__read_file)
const stat = promisify(__stat)

#define await_all(...) await Promise.all([ __VA_ARGS__ ])

function str_skip(s1, s2)
{
	if (s1.startsWith(s2))
		return s1.slice(s2.length)

	return NULL
}

async function read_str(filename)
{
	try {
		const __str = await read_file(filename, 'utf8')
		const str = __str.trimEnd()

		return str
	} catch {
		return NULL
	}
}

async function test_exist(filename)
{
	try {
		await stat(filename)
		return 0
	} catch {
		return -1
	}
}

async function read_int(filename)
{
	const str = await read_str(filename)
	const integer = parseInt(str)

	return integer
}

async function git(cwd, ...args)
{
	try {
		const options = {
			cwd,
			windowsHide: 1,
		}
		const { stdout } = await exec_file('git', args, options)
		const str = stdout.trimEnd()

		return str
	} catch {
		return NULL
	}
}

async function stat_head(st, cwd)
{
	const __branch = git(cwd, 'symbolic-ref', '--short', 'HEAD')
	const __oid = git(cwd, 'rev-parse', '--short', '--verify', 'HEAD')

	st.head = {}
	;[ st.head.branch, st.head.oid ] = await_all(__branch, __oid)

	if (!st.head.oid)
		st.head.type = GIT_UNBORN
	else if (!st.head.branch)
		st.head.type = GIT_DETACHED
	else
		st.head.type = GIT_BRANCH

	if (st.head.oid)
		st.head.oid = st.head.oid.slice(0, 12)
}

async function try_stat_rebase_merge(dotgit)
{
	const __head = read_str(`${dotgit}/rebase-merge/head-name`)
	const __step = read_int(`${dotgit}/rebase-merge/msgnum`)
	const __total = read_int(`${dotgit}/rebase-merge/end`)
	const [ head, step, total ] = await_all(__head, __step, __total)

	if (head) {
		const branch = str_skip(head, 'refs/heads/')
		const rebase = {
			branch,
			step,
			total,
		}

		return rebase
	}

	return NULL
}

async function try_stat_rebase_apply(dotgit)
{
	const __err = test_exist(`${dotgit}/rebase-apply/rebasing`)
	const __head = read_str(`${dotgit}/rebase-apply/head-name`)
	const __step = read_int(`${dotgit}/rebase-apply/next`)
	const __total = read_int(`${dotgit}/rebase-apply/last`)
	const [ err, head, step, total ] = await_all(__err, __head, __step,
						     __total)

	if (!err) {
		const branch = head ? str_skip(head, 'refs/heads/') : NULL
		const rebase = {
			branch,
			step,
			total,
		}

		return rebase
	}

	return NULL
}

async function stat_rebase(st, dotgit)
{
	const __merge = try_stat_rebase_merge(dotgit)
	const __apply = try_stat_rebase_apply(dotgit)
	const [ merge, apply ] = await_all(__merge, __apply)

	st.progress.rebase = {}

	if (merge)
		st.progress.rebase = merge
	else if (apply)
		st.progress.rebase = apply
	else
		return

	st.progress.active |= GIT_REBASING
}

async function stat_apply(st, dotgit)
{
	const __err = test_exist(`${dotgit}/rebase-apply/applying`)
	const __step = read_int(`${dotgit}/rebase-apply/next`)
	const __total = read_int(`${dotgit}/rebase-apply/last`)
	const [ err, step, total ] = await_all(__err, __step, __total)

	st.progress.apply = {}

	if (!err) {
		st.progress.apply.step = step
		st.progress.apply.total = total
		st.progress.active |= GIT_APPLYING
	}
}

async function stat_merge(st, dotgit)
{
	const head = await read_str(`${dotgit}/MERGE_HEAD`)

	st.progress.merge = {}

	if (head) {
		const __oids = head.split('\n')
		const oids = __oids.map(oid => oid.slice(0, 12))

		st.progress.merge.oids = oids
		st.progress.active |= GIT_MERGING
	}
}

function parse_todo(str)
{
	const __lines = str.split('\n')
	const lines = __lines.filter(line => line && line[0] != '#')

	if (lines.length) {
		const todo = {}
		const tokens = lines[0].split(/\s+/)

		todo.first = {}
		todo.first.cmd = tokens[0]
		todo.first.oid = tokens[1]

		todo.len = lines.length
		return todo
	}

	return NULL
}

async function stat_cherry_pick(st, dotgit)
{
	const __oid = read_str(`${dotgit}/CHERRY_PICK_HEAD`)
	const __todo_str = read_str(`${dotgit}/sequencer/todo`)
	const [ oid, todo_str ] = await_all(__oid, __todo_str)
	let todo

	st.progress.cherrypick = {}

	if (todo_str)
		todo = parse_todo(todo_str)

	if (oid) {
		st.progress.cherrypick.oid = oid
		st.progress.cherrypick.remaining = 1
	}

	if (todo && todo.first.cmd == 'pick') {
		st.progress.cherrypick.oid = todo.first.oid
		st.progress.cherrypick.remaining = todo.len
	}

	if (st.progress.cherrypick.oid) {
		const short = st.progress.cherrypick.oid.slice(0, 12)

		st.progress.cherrypick.oid = short
		st.progress.active |= GIT_CHERRYPICKING
	}
}

async function stat_revert(st, dotgit)
{
	const __oid = read_str(`${dotgit}/REVERT_HEAD`)
	const __todo_str = read_str(`${dotgit}/sequencer/todo`)
	const [ oid, todo_str ] = await_all(__oid, __todo_str)
	let todo

	st.progress.revert = {}

	if (todo_str)
		todo = parse_todo(todo_str)

	if (oid) {
		st.progress.revert.oid = oid
		st.progress.revert.remaining = 1
	}

	if (todo && todo.first.cmd == 'revert') {
		st.progress.revert.oid = todo.first.oid
		st.progress.revert.remaining = todo.len
	}

	if (st.progress.revert.oid) {
		const short = st.progress.revert.oid.slice(0, 12)

		st.progress.revert.oid = short
		st.progress.active |= GIT_REVERTING
	}
}

async function stat_bisect(st, dotgit, cwd)
{
	const branch = await read_str(`${dotgit}/BISECT_START`)

	st.progress.bisect = {}

	if (branch) {
		const ref = await git(cwd, 'show-ref', '--verify',
				      `refs/heads/${branch}`)

		if (ref)
			st.progress.bisect.branch = branch

		st.progress.active |= GIT_BISECTING
	}
}

async function stat_progress(st, dotgit, cwd)
{
	let fn
	const fns = [
		stat_rebase,
		stat_apply,
		stat_merge,
		stat_cherry_pick,
		stat_revert,
		stat_bisect,
	]
	const tasks = []

	st.progress = {}
	st.progress.active = 0

	for (fn of fns) {
		const task = fn(st, dotgit, cwd)

		tasks.push(task)
	}

	await_all(...tasks)
}

async function stat_remote(st, cwd, dotgit)
{
	let branch = st.head.branch
	let comps

	st.remote = {}

	if (!branch) {
		if (st.progress.active & GIT_REBASING)
			branch = st.progress.rebase.branch
		if (!branch && st.progress.active & GIT_BISECTING)
			branch = st.progress.bisect.branch
	}

	if (branch) {
		const __name = git(cwd, 'config', 'get',
				   `branch.${branch}.remote`)
		const name = await __name

		if (name && name != '.')
			st.remote.name = name
	}

	if (st.remote.name)
		st.remote.url = await git(cwd, 'remote', 'get-url',
					  st.remote.name)

	if (st.remote.url)
		comps = st.remote.url.replace(/\/$/, '').split(/[/:]/)
	else
		comps = dotgit.split('/')

	st.repo = comps.at(-1)
	if (comps.at(-1) == '.git')
		st.repo = comps.at(-2)

	if (!st.repo.endsWith('.git'))
		st.repo += '.git'
}

export async function __git_stat(cwd)
{
	const dotgits = await git(cwd, 'rev-parse', '--path-format=absolute',
				  '--git-common-dir', '--absolute-git-dir')

	if (dotgits) {
		const st = {}
		const [ dir_common, dir_worktree ] = dotgits.split('\n')

		const __stat_head = stat_head(st, cwd)
		const __stat_progress = stat_progress(st, dir_worktree, cwd)

		await_all(__stat_head, __stat_progress)
		await stat_remote(st, cwd, dir_common)

		return st
	}

	return NULL
}
