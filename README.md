Discord Rich Presence with Git
==============================

Monitors editor state and Git repository status and reports them in Discord
Rich Presence.

Features
--------

* Shows the active branch, detached HEAD, unborn branch, and ongoing rebase
  progress.
* Shows the active file and current line number.
* Selects Rich Presence icons from the repository state or active file type.

Requirements
------------

* git(1) in PATH.
* Running Discord desktop client.

Platform Support
----------------

Targets Discord's local IPC transport on Linux distributions (including Flatpak
and Snap), macOS, and Windows.

Demos
-----

![Standard Workspace](https://cdn.jsdelivr.net/gh/barroit/code-discordrp@master/media/demo_1.png)

![Unborn Branch](https://cdn.jsdelivr.net/gh/barroit/code-discordrp@master/media/demo_2.png)

![Rebase](https://cdn.jsdelivr.net/gh/barroit/code-discordrp@master/media/demo_3.png)

![Detached HEAD](https://cdn.jsdelivr.net/gh/barroit/code-discordrp@master/media/demo_4.png)

![Standalone File](https://cdn.jsdelivr.net/gh/barroit/code-discordrp@master/media/demo_5.png)

![Real World](https://cdn.jsdelivr.net/gh/barroit/code-discordrp@master/media/demo_6.png)
