// SPDX-FileCopyrightText: 2026 VectorFrost contributors
// SPDX-License-Identifier: GPL-3.0-or-later
import St from 'gi://St';
import Shell from 'gi://Shell';
import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';
import {BackgroundManager} from 'resource:///org/gnome/shell/ui/background.js';

export default class VectorOverview extends Extension {
    enable() {
        this.shownId = Main.overview.connect('shown', () => this.highlight());
        this.changedId = global.workspace_manager.connect('active-workspace-changed', () => {
            if (Main.overview.visible) this.highlight();
        });
        this.layers = [];
        this.context = St.ThemeContext.get_for_stage(global.stage);
        this.scaleId = this.context.connect('notify::scale-factor', () => this.refresh());
        this.monitorId = Main.layoutManager.connect('monitors-changed', () => this.refresh());
        this.refresh();
    }

    highlight(clear = false) {
        const visit = actor => {
            if (actor.has_style_class_name?.('window-picker')) {
                if (!clear && actor.metaWorkspace?.active)
                    actor.add_style_class_name('vector-current');
                else
                    actor.remove_style_class_name('vector-current');
                return;
            }
            if (!actor.has_style_class_name?.('apps-scroll-view'))
                actor.get_children().forEach(visit);
        };
        visit(Main.layoutManager.overviewGroup);
    }

    refresh() {
        this.clearLayers();
        for (const [monitorIndex, monitor] of Main.layoutManager.monitors.entries()) {
            const {x, y, width, height} = monitor;
            const container = new St.Widget({name: 'vector-frost-layer', x, y, width, height,
                reactive: false, clip_to_allocation: true});
            container.add_effect_with_name('frost', new Shell.BlurEffect({
                mode: Shell.BlurMode.ACTOR, radius: 36 * this.context.scale_factor, brightness: 0.62,
            }));
            Main.layoutManager.overviewGroup.insert_child_at_index(container, 0);
            const layer = {container};
            this.layers.push(layer);
            layer.manager = new BackgroundManager({container, monitorIndex, controlPosition: false});
        }
    }

    clearLayers() {
        for (const {manager, container} of this.layers) {
            manager?.destroy();
            container.destroy();
        }
        this.layers = [];
    }

    disable() {
        Main.overview.disconnect(this.shownId);
        global.workspace_manager.disconnect(this.changedId);
        this.highlight(true);
        Main.layoutManager.disconnect(this.monitorId);
        this.context.disconnect(this.scaleId);
        this.context = null;
        this.clearLayers();
    }
}
