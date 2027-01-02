/* SPDX-License-Identifier: GPL-3.0-or-later */

#include "generated/build.h"

{
   "name": BUILD_REPO_NAME,
   "type": "module",
   "version": BUILD_REPO_VERSION,
   "publisher": "barroit",
   "license": "GPL-3.0-or-later",
   "main": "discordrp.js",
   "engines": {
      "vscode": "^1.74.0"
   },
   "activationEvents": [
      "onStartupFinished"
   ],
   "contributes": {
      "configuration": {
         "type": "object",
         "properties": {
            "discordrp.interval": {
               "type": "number",
               "description": "Delay between presence checks, in milliseconds",
               "default": 1039
            }
         }
      },
      "commands": [
#include "generated/cmdtab.h"
      ]
   },
   "displayName": "Discord Rich Presence with Git",
   "description": "Display editor and Git repository state in Discord Rich Presence",
   "icon": "media/negi.png",
   "categories": [
      "Other"
   ],
   "repository": {
      "type": "git",
      "url": BUILD_REPO_URL_NPM
   }
}
