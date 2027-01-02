# SPDX-License-Identifier: GPL-3.0-or-later

name := discordrp
version := 0.0.0

ifneq ($(filter extra-prereqs,$(.FEATURES)),extra-prereqs)
  $(error GNU Make >= 4.3 is required. Your Make version is $(MAKE_VERSION))
endif

MAKEFLAGS += -rRL

.DEFAULT_GOAL := build/$(name).vsix

build/$(name).vsix:

.force:

include mbuild/helper

include mbuild/header

include mbuild/preprocess

include mbuild/compile

include mbuild/executable

include mbuild/install

include mbuild/clean
