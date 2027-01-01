/* SPDX-License-Identifier: GPL-3.0-or-later */
/*
 * Copyright 2027 Jiamu Sun <39@barroit.sh>
 */

#ifndef GIT_H
#define GIT_H

/**
 * macro GIT_BRANCH - Indicate HEAD points to a branch with a commit.
 */
#define GIT_BRANCH 0

/**
 * macro GIT_UNBORN - Indicate HEAD has no commit.
 */
#define GIT_UNBORN 1

/**
 * macro GIT_DETACHED - Indicate HEAD is detached at a commit.
 */
#define GIT_DETACHED 2

/**
 * macro GIT_REBASING - Indicate a rebase is in progress.
 */
#define GIT_REBASING (1 << 0)

/**
 * macro GIT_MERGING - Indicate a merge is in progress.
 */
#define GIT_MERGING (1 << 1)

/**
 * macro GIT_APPLYING - Indicate a non-rebasing git-am(1) session is in
 *			progress.
 */
#define GIT_APPLYING (1 << 2)

/**
 * macro GIT_CHERRYPICKING - Indicate a cherry-pick is in progress.
 */
#define GIT_CHERRYPICKING (1 << 3)

/**
 * macro GIT_REVERTING - Indicate a revert is in progress.
 */
#define GIT_REVERTING (1 << 4)

/**
 * macro GIT_BISECTING - Indicate a bisect is in progress.
 */
#define GIT_BISECTING (1 << 5)

#if 0
/**
 * struct git_stat - Repository state returned by git_stat()
 * @head: Current HEAD.
 * @head.type: %GIT_BRANCH, %GIT_UNBORN, or %GIT_DETACHED.
 * @head.branch: Branch name, or %NULL if detached or unreadable.
 * @head.oid: HEAD commit hash (up to 12 characters), or %NULL if unborn.
 * @progress: Operations in progress.
 * @progress.active: Bitmask of active operations.
 * @progress.rebase: Available when %GIT_REBASING is set.
 * @progress.rebase.branch: Branch name, or %NULL if unavailable.
 * @progress.rebase.step: Current step.
 * @progress.rebase.total: Total steps.
 * @progress.apply: Available when %GIT_APPLYING is set.
 * @progress.apply.step: Current patch number.
 * @progress.apply.total: Total patches.
 * @progress.merge: Available when %GIT_MERGING is set.
 * @progress.merge.oids: List of commit hashes (up to 12 characters each).
 * @progress.cherrypick: Available when %GIT_CHERRYPICKING is set.
 * @progress.cherrypick.oid: Hash of the commit being picked (up to 12
 *			     characters).
 * @progress.cherrypick.remaining: Number of commits left to pick.
 * @progress.revert: Available when %GIT_REVERTING is set.
 * @progress.revert.oid: Hash of the commit being reverted (up to 12
 *			 characters).
 * @progress.revert.remaining: Number of commits left to revert.
 * @progress.bisect: Available when %GIT_BISECTING is set.
 * @progress.bisect.branch: Starting branch, omitted unless it exists locally.
 * @remote: Remote of the current, rebasing, or bisecting branch.
 * @remote.name: Remote name, omitted if unset or set to the current local
 *		 repository.
 * @remote.url: Remote URL or %NULL, omitted if @remote.name is absent.
 * @repo: Repository name ending in ``.git``.
 */
struct git_stat {
	struct {
		int type;
		const char *branch;
		const char *oid;
	} head;

	struct {
		unsigned int active;

		struct {
			const char *branch;
			unsigned int step;
			unsigned int total;
		} rebase;

		struct {
			unsigned int step;
			unsigned int total;
		} apply;

		struct {
			const char **oids;
		} merge;

		struct {
			const char *oid;
			unsigned int remaining;
		} cherrypick;

		struct {
			const char *oid;
			unsigned int remaining;
		} revert;

		struct {
			const char *branch;
		} bisect;
	} progress;

	struct {
		const char *name;
		const char *url;
	} remote;

	const char *repo;
};
#endif

/**
 * git_stat() - Probe Git repository state at a directory.
 * @cwd: Directory to probe, or %NULL to use the current working directory.
 *
 * Return: Promise resolving to &struct git_stat, or %NULL if @cwd
 * isn't in a Git repository, git is missing, or probing fails.
 */
#define git_stat(cwd) __git_stat(cwd)

#ifndef __git_module
import {
	__git_stat,
} from
#endif

#endif /* GIT_H */
