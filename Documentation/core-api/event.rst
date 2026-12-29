.. SPDX-License-Identifier: GPL-3.0-or-later

============
Event Timers
============

include/event.h provides raw and pausable one-shot timers. The module starts
paused, so event_resume() must be called before pausable timers run. Raw timers
aren't affected by event_pause() or event_resume().

API Reference
=============

.. kernel-doc:: /include/event.h
