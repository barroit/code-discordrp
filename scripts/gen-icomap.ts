/* SPDX-License-Identifier: GPL-3.0-or-later */

import {
	fileIcons as __file_icons,
} from '../material-icon/src/core/icons/fileIcons.ts'
import {
	languageIcons as language_icons,
} from '../material-icon/src/core/icons/languageIcons.ts'

const file_icons = __file_icons.icons
const map: Record<string, string> = {}
let icon
let entries
let entry

for (icon of language_icons) {
	let id

	for (id of icon.ids) {
		const key = id.toLowerCase()

		map[key] = icon.name
	}
}

for (icon of file_icons) {
	if (icon.fileExtensions) {
		let ext

		for (ext of icon.fileExtensions) {
			const key = ext.toLowerCase()

			map[key] = icon.name
		}
	}
}

for (icon of file_icons) {
	if (icon.fileNames) {
		let file

		for (file of icon.fileNames) {
			const key = file.toLowerCase()

			map[key] = icon.name
		}
	}
}

entries = Object.entries(map)
for (entry of entries) {
	const key = JSON.stringify(entry[0])
	const val = JSON.stringify(entry[1])

	console.log(`${key}: ${val},`)
}
