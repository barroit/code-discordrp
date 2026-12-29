.. SPDX-License-Identifier: GPL-3.0-or-later

============
Build System
============

The build system is defined by Makefile and modular rule files under mbuild/,
and requires GNU Make 4.3 or later.

The default target builds the VS Code extension package build/$(name).vsix.
``make install`` installs the package with code(1). ``make uninstall`` removes
the extension.

Configuration
=============

name
	Sets the extension name and command prefix in Makefile.

version
	Sets the package version in Makefile.

DEBUG
	Preserves debug information in build/$(name).js when non-empty
	(``DEBUG=1 make``).

Targets
=======

build/$(name).vsix
	Packages the extension archive with vsce(1).

install
	Builds build/$(name).vsix and installs it with code(1).

uninstall
	Removes the installed extension with code(1).

clean
	Removes generated outputs while preserving probe files, preprocessed
	command modules, and copied packaging files.

distclean
	Removes all build outputs and generated files, returning the tree to its
	unbuilt state.

Module Layout
=============

Makefile includes mbuild/ rule files in order:

mbuild/helper
	Shared helper macros.

mbuild/header
	Metadata probes and generated headers.

mbuild/preprocess
	Source preprocessing and header dependency tracking.

mbuild/executable
	Bundle creation and final script assembly.

mbuild/install
	Extension packaging and installation rules.

mbuild/clean
	Build artifact cleanup rules.

Build Rules
===========

Build Graph
-----------

Dependency graph for the default target build/$(name).vsix::

	build/$(name).vsix
	├── build/$(name).js
	│   ├── build/$(name).terser (skipped when DEBUG is set)
	│   │   └── build/$(name).rollup
	│   │       ├── $(pp-lib)
	│   │       │   ├── lib/*.js
	│   │       │   └── include/generated/cmdlist.h
	│   │       └── $(pp-cmd)
	│   │           └── command/*.js
	│   └── build/.debug
	├── $(pp-meta)
	│   ├── package.json
	│   ├── include/generated/build.h
	│   │   ├── build/probe/repo/name
	│   │   ├── build/probe/repo/version
	│   │   ├── build/probe/repo/url
	│   │   └── build/probe/repo/url_npm
	│   │       └── build/probe/repo/url
	│   └── include/generated/cmdtab.h
	└── build/<FILE> (copied as-is from <FILE>)

Stale-Output Updates
--------------------

Targets whose content changes outside Make's file dependency graph run on every
invocation and update their output through mbuild/helper macros, preserving
mtimes when output hasn't changed:

mv-stale-f
	Called with (SRC, DST, FORCE, LABEL). Replaces DST with SRC and updates
	DST's timestamp when DST is missing, differs from SRC, or FORCE is
	non-empty. Prints the update when LABEL is non-empty.

mv-stale-c
	Called with (CMD, DST, FORCE). Runs CMD into a temporary file and
	updates DST with mv-stale-f, passing CMD as LABEL.

Probes and Generated Headers
----------------------------

build/probe/repo/ holds plain-text repository metadata:

name
	Value of name from Makefile.

version
	Value of version from Makefile.

url
	Repository remote URL, read from the first Git remote with
	``git remote get-url``. Must use git@ format.

url_npm
	Value of build/probe/repo/url prefixed with "git+ssh://" for npm
	package.json compliance.

scripts/gen-header.sh turns probe file paths into a C header of uppercased,
underscore-separated string macros. include/generated/build.h uses this to
define ``BUILD_REPO_<FIELD>`` macros from build/probe/repo/.

Command metadata headers derive each command name from the filename stem of
command/\*.js and use name as the category prefix:

include/generated/cmdtab.h
	JSON command entries for contributes.commands in package.json, emitted
	by scripts/gen-cmdtab.awk.

include/generated/cmdlist.h
	JavaScript array entries pairing each command ID with
	``import('../command/<CMD>.js')``, emitted by scripts/gen-cmdlist.awk.

Preprocessing
-------------

mbuild/preprocess tracks three target lists:

pp-lib
	Library targets.

pp-cmd
	Command targets under command/.

pp-meta
	Metadata targets.

Pattern rules build/%.js and build/%.json preprocess source files with cpp(1),
searching include/ for quoted headers and emitting valid JavaScript or JSON
without linemarkers. Generated \*.d dependency files are loaded for every target
in pp-lib, pp-cmd, and pp-meta so header edits trigger rebuilds.

Targets that include generated headers declare explicit prerequisites in
mbuild/preprocess, since those headers aren't tracked by \*.d until the first
build.

cmdtab.h and cmdlist.h glob command/\*.js, while pp-cmd is an explicit list. New
files under command/ must also appear in pp-cmd to be preprocessed,
dependency-tracked, and included in the bundle prerequisites.

Bundling and Minification
-------------------------

rollup(1) bundles $(pp-lib) and $(pp-cmd) into build/$(name).rollup as a single
file, keeping vscode external. terser(1) minifies build/$(name).rollup into
build/$(name).terser.

When DEBUG is non-empty, build/$(name).rollup is selected, skipping terser(1)
and preserving debug symbols. Otherwise, build/$(name).terser is selected.

build/$(name).js prepends the SPDX header from package.json to the selected
bundle. build/.debug records whether DEBUG was set so toggling DEBUG forces
build/$(name).js to rebuild.

Packaging
---------

Packaging files are copied into build/ by build/%. vsce(1) packages build/ into
build/$(name).vsix, omitting intermediate artifacts listed in .vscodeignore.
