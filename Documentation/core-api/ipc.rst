.. SPDX-License-Identifier: GPL-3.0-or-later

===========
Discord IPC
===========

include/ipc.h manages a single module-wide Discord IPC socket connection. The
module tracks connection status with two flags:

IPC_CONNECTING
	Indicates probing or a pending handshake

IPC_CONNECTED
	Indicates the handshake completed and the socket is ready.

While connecting or reconnecting, the module probes for a Discord IPC socket
periodically in the background. disconnect_cb() fires only when a socket closes
while IPC_CONNECTED.

Socket discovery follows `Discord RPC over IPC`_ for standard paths and
`discord-rpc notes`_ for socket names. On non-Windows platforms, it also probes
XDG_RUNTIME_DIR along with its Flatpak and Snap subdirectories.

API Reference
=============

.. kernel-doc:: /include/ipc.h

.. _Discord RPC over IPC:
   https://docs.discord.com/developers/topics/rpc#rpc-over-ipc

.. _discord-rpc notes:
   https://github.com/discord/discord-rpc/blob/master/
   documentation/hard-mode.md#notes
