/* SPDX-License-Identifier: GPL-3.0-or-later */
/*
 * Copyright 2026 Jiamu Sun <39@barroit.sh>
 */

#ifndef CODE_H
#define CODE_H

import {
	commands as code_commands,
	window as code_window,
	workspace as code_workspace,
} from 'vscode'

#define code_cmd_add code_commands.registerCommand

#define code_editor code_window.activeTextEditor

#define code_focused code_window.state.focused

#define code_on_focus code_window.onDidChangeWindowState

#define code_ws_roots code_workspace.workspaceFolders

#define code_ws_file code_workspace.workspaceFile

#define code_rel_path code_workspace.asRelativePath

#endif /* CODE_H */
