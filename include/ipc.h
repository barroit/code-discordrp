/* SPDX-License-Identifier: GPL-3.0-or-later */
/*
 * Copyright 2026 Jiamu Sun <39@barroit.sh>
 */

#ifndef IPC_H
#define IPC_H

/**
 * macro IPC_CONNECTING - Indicate connection or reconnection is in progress.
 */
#define IPC_CONNECTING (1 << 0)

/**
 * macro IPC_CONNECTED - Indicate the IPC socket is ready.
 */
#define IPC_CONNECTED (1 << 1)

/**
 * macro ipc_connecting - Test whether the IPC module is connecting.
 *
 * Return: Non-zero if %IPC_CONNECTING is set, 0 otherwise.
 */
#define ipc_connecting (__ipc_ctx.state & IPC_CONNECTING)

/**
 * macro ipc_connected - Test whether the IPC module is connected.
 *
 * Return: Non-zero if %IPC_CONNECTED is set, 0 otherwise.
 */
#define ipc_connected (__ipc_ctx.state & IPC_CONNECTED)

/**
 * ipc_set_ops() - Register IPC connection callbacks.
 * @connect_cb: Callback invoked when the socket becomes ready.
 * @disconnect_cb: Callback invoked when the socket closes while connected.
 */
#define ipc_set_ops(connect_cb, disconnect_cb) \
	__ipc_set_ops(connect_cb, disconnect_cb)

/**
 * ipc_start() - Start connecting to a Discord IPC socket.
 *
 * Must be called after ipc_set_ops().
 */
#define ipc_start() __ipc_start()

/**
 * ipc_presence() - Send a SET_ACTIVITY frame to the IPC socket.
 * @activity: Activity payload object.
 *
 * Does nothing if not connected.
 */
#define ipc_presence(activity) __ipc_presence(activity)

/**
 * ipc_stop() - Stop connecting and close the IPC socket.
 *
 * No-op if not started.
 */
#define ipc_stop() __ipc_stop()

#ifndef __ipc_module
import {
	__ipc_ctx,
	__ipc_set_ops,
	__ipc_start,
	__ipc_stop,
	__ipc_presence,
} from
#endif

#endif /* IPC_H */
