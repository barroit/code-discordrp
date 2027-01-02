.. SPDX-License-Identifier: GPL-3.0-or-later

============
Build System
============

Requirements and Targets
========================

mbuild requires GNU Make 4.3 or later. Built-in implicit rules and variables are
disabled, and symlink target timestamps are checked. External tools used by the
build system are cpp(1), awk(1), sh(1), git(1), tsc, node(1), rollup, terser,
vsce, and code.

The default goal is build/<name>.vsix. Repository name and version are set in
Makefile. Additional targets are:

install
	Builds and installs build/<name>.vsix.

uninstall
	Removes the installed extension.

clean
	Drops intermediate build artifacts while keeping metadata.

distclean
	Drops all build system generated files.

Generated Inputs
================

Repository metadata inputs are:

build/probe/repo/url
	Expects the remote URL in SSH format.

build/probe/repo/url_npm
	Generates a valid npm package.json repository URL for that remote URL.

include/generated/build.h
	Converts the probed information into header definitions.

include/generated/cmdtab.h and include/generated/cmdlist.h discover commands
from command/\*.js, using each file stem as the command name under
<repo_name>.<cmd>:

include/generated/cmdlist.h
	Defines the command table for source code.

include/generated/cmdtab.h
	Defines the command table for package.json.

The icon map is generated from material-icon into include/generated/icomap.h.

Preprocessing
=============

Source files listed in pp-lib, pp-cmd, and pp-meta are preprocessed into build/.
Preprocessing runs cpp(1). The build system supports incremental preprocessing.

Since header dependencies are emitted only after the first preprocess (via
incremental preprocessing), some of the targets declare their required generated
headers directly.

Bundling
========

rollup bundles build/lib/bootstrap.pp, which serves as the bootstrap entry point
for the entire extension.

build/<repo_name>.js is copied from either build/<repo_name>.rollup or
build/<repo_name>.terser, depending on the DEBUG environment variable. Changing
that variable makes build/<repo_name>.js out of date.

Nonempty DEBUG selects build/<repo_name>.rollup (unminified, with inline
sourcemaps for debugging); empty DEBUG selects build/<repo_name>.terser
(minified, with comments stripped).
