#!/bin/awk -f
# SPDX-License-Identifier: GPL-3.0-or-later

BEGIN {
	FS = "/"
	cat = ARGV[1]

	delete ARGV[1]
}

{
	cmd = $NF

	sub(/\.js$/, "", cmd)
	sub(/\.js$/, ".pp", $0)

	printf "[ '%s.%s', import('%s') ],\n", cat, cmd, $0
}
