// SPDX-FileCopyrightText: 2027 VectorFrost contributors
// SPDX-License-Identifier: GPL-3.0-or-later
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {URL} from 'node:url';

const source = new URL('../src/', import.meta.url);
const read = path => readFileSync(new URL(path, source), 'utf8');
assert.ok(read('VectorFrostPanel/gnome-shell/gnome-shell.css').trim());
for (const version of ['3.0', '4.0']) {
    for (const style of ['gtk.css', 'gtk-dark.css']) {
        assert.ok(read(`VectorFrost/gtk-${version}/${style}`).trim());
    }
}
for (const name of ['controls', 'overview']) {
    const uuid = `vector-${name}@local`;
    const metadata = JSON.parse(read(`${uuid}/metadata.json`));
    assert.equal(metadata.uuid, uuid);
    assert.ok(metadata['shell-version'].includes('51'));
    assert.ok(read(`${uuid}/extension.js`).trim());
}
