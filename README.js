#define CDN_DEMOS __cdn_prefix/code-discordrp@master/media
#define __cdn_prefix https:/&#47;cdn.jsdelivr.net/gh/barroit

#define _NL

Discord Rich Presence with Git
==============================
_NL
Monitors editor state and Git repository status and reports them in Discord
Rich Presence.
_NL
Features
--------
_NL
* Shows the active branch, detached HEAD, unborn branch, and ongoing rebase
  progress.
* Shows the active file and current line number.
* Selects Rich Presence icons from the repository state or active file type.
_NL
Requirements
------------
_NL
* git(1) in PATH.
* Running Discord desktop client.
_NL
Platform Support
----------------
_NL
Targets Discord’s local IPC transport on Linux distributions (including Flatpak
and Snap), macOS, and Windows.
_NL
Demos
-----
_NL
![Standard Workspace](CDN_DEMOS/demo_1.png)
_NL
![Unborn Branch](CDN_DEMOS/demo_2.png)
_NL
![Rebase](CDN_DEMOS/demo_3.png)
_NL
![Detached HEAD](CDN_DEMOS/demo_4.png)
_NL
![Standalone File](CDN_DEMOS/demo_5.png)
_NL
![Real World](CDN_DEMOS/demo_6.png)
