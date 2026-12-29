/* SPDX-License-Identifier: GPL-3.0-or-later */
/*
 * Copyright 2026 Jiamu Sun <39@barroit.sh>
 */

#ifndef EVENT_H
#define EVENT_H

/**
 * macro EVENT_SRC_INIT - Initialize an event source.
 */
#define EVENT_SRC_INIT [ NULL ]

/**
 * event_src_of() - Retrieve the timer from an event source.
 * @src: Event source initialized with %EVENT_SRC_INIT.
 *
 * Return: Timer associated with @src, or %NULL if none has been added.
 */
#define event_src_of(x) x[0]

/**
 * event_init() - Initialize the event module.
 *
 * Starts the module in the paused state with no registered pausable timers.
 */
#define event_init() __event_init()

/**
 * event_raw_timer_add() - Add an unpausable timer.
 * @__src: Event source initialized with %EVENT_SRC_INIT.
 * @msec: Delay in milliseconds.
 * @cb: Callback invoked with the timer source when the delay elapses.
 */
#define event_raw_timer_add(__src, msec, cb) \
	__event_raw_timer_add(__src, msec, cb)

/**
 * event_raw_timer_advance() - Reschedule an unpausable timer.
 * @src: Timer to reschedule.
 * @msec: Delay in milliseconds.
 *
 * Schedules a new timeout without cancelling any pending one.
 */
#define event_raw_timer_advance(src, msec) __event_raw_timer_advance(src, msec)

/**
 * event_raw_timer_del() - Cancel an unpausable timer.
 * @src: Timer to cancel.
 */
#define event_raw_timer_del(src) __event_raw_timer_del(src)

/**
 * event_timer_valid() - Check whether a pausable timer is active.
 * @src: Timer to check.
 *
 * Return: %true if the module isn't paused and @src is registered, %false
 * otherwise.
 */
#define event_timer_valid(src) __event_timer_valid(src)

/**
 * event_timer_add() - Add a pausable timer.
 * @__src: Event source initialized with %EVENT_SRC_INIT.
 * @msec: Delay in milliseconds.
 * @cb: Callback invoked with the timer source when the delay elapses.
 *
 * If the module is paused, scheduling is deferred until event_resume().
 */
#define event_timer_add(__src, msec, cb) __event_timer_add(__src, msec, cb)

/**
 * event_timer_advance() - Reschedule a pausable timer.
 * @src: Timer to reschedule.
 * @msec: Delay in milliseconds.
 *
 * Does nothing if event_timer_valid() returns %false. Schedules a new timeout
 * without cancelling any pending one.
 */
#define event_timer_advance(src, msec) __event_timer_advance(src, msec)

/**
 * event_timer_del() - Cancel and unregister a pausable timer.
 * @src: Timer to cancel.
 */
#define event_timer_del(src) __event_timer_del(src)

/**
 * event_pause() - Pause all pausable timers.
 *
 * Cancels pending timeouts while keeping timers registered for event_resume().
 */
#define event_pause() __event_pause()

/**
 * event_resume() - Resume all pausable timers.
 *
 * Clears the paused state and re-registers each pausable timer with a delay of
 * 0 ms, invalidating prior timer sources.
 */
#define event_resume() __event_resume()

#ifndef __event_module
import {
	__event_init,
	__event_raw_timer_add,
	__event_raw_timer_advance,
	__event_raw_timer_del,
	__event_timer_valid,
	__event_timer_add,
	__event_timer_advance,
	__event_timer_del,
	__event_pause,
	__event_resume,
} from
#endif

#endif /* EVENT_H */
