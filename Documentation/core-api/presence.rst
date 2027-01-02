.. SPDX-License-Identifier: GPL-3.0-or-later

================
Discord Presence
================

include/presence.h runs a single module-wide periodic update loop for Discord
Rich Presence activity built from Git and editor state. The loop runs on a
pausable timer from :doc:`event`. It sends an update only when the new activity
differs from the cached one.

API Reference
=============

.. kernel-doc:: /include/presence.h
