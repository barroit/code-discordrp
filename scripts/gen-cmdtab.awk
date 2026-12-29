#!/bin/awk -f
# SPDX-License-Identifier: GPL-3.0-or-later

BEGIN {
	FS = "/"
	cat = ARGV[1]

	delete ARGV[1]
}

NR > 1 {
	print ","
}

{
	cmd = $NF

	sub(/\.js$/, "", cmd)

	print "{"
	printf "   \"command\": \"%s.%s\",\n", cat, cmd
	printf "   \"title\": \"%s\",\n", cmd
	printf "   \"category\": \"%s\",\n", cat
	printf "   \"filename\": \"%s\"\n", $0
	printf "}"
}

END {
	print ""
}
