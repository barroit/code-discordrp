.. SPDX-License-Identifier: GPL-3.0-or-later

============
Build System
============

The build system is defined by Makefile and modular rule files under mbuild/,
and requires GNU Make 4.3 or later.

The default target builds the VS Code extension package build/discordrp.vsix.
``make install`` installs the package with code(1). ``make uninstall`` removes
the extension.
