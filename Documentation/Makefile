# SPDX-License-Identifier: GPL-3.0-or-later

.PHONY: html

html:
	sphinx-build --conf-dir sphinx -q --builder $@ . build/$@

.PHONY: distclean

distclean:
	rm -rf build
