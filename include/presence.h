/* SPDX-License-Identifier: GPL-3.0-or-later */
/*
 * Copyright 2027 Jiamu Sun <39@barroit.sh>
 */

#ifndef PRESENCE_H
#define PRESENCE_H

/**
 * presence_start() - Start the presence update loop.
 *
 * Must not be called more than once.
 */
#define presence_start() __presence_start()

/**
 * presence_reset() - Clear the cached activity used for diffing.
 */
#define presence_reset() __presence_reset()

#ifndef __presence_module
import {
	__presence_start,
	__presence_reset,
} from
#endif

#endif /* PRESENCE_H */
