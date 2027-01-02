// SPDX-FileCopyrightText: 2027 VectorFrost contributors
// SPDX-License-Identifier: GPL-3.0-or-later
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {URL} from 'node:url';

const source = new URL('../src/', import.meta.url);
const read = path => readFileSync(new URL(path, source), 'utf8');
assert.match(read('VectorFrost/index.theme'), /^GtkTheme=VectorFrost$/m);
const shared = read('VectorFrost/controls.css');
const tokens = new Set(shared.match(/@vf_[a-z]+/g));
assert.ok(tokens.size > 0);
for (const version of ['3.0', '4.0']) {
    for (const style of ['gtk.css', 'gtk-dark.css']) {
        const css = read(`VectorFrost/gtk-${version}/${style}`);
        assert.ok(css.includes('@import url("../controls.css");'));
        for (const token of tokens)
            assert.ok(css.includes(`@define-color ${token.slice(1)} `), token);
    }
}
