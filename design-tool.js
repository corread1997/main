/**
 * In-page design tool for Wade Enterprise Global
 * Open with ?design=1 in the URL (e.g. index.html?design=1)
 */
(function () {
    "use strict";

    if (!window.location.search.includes("design=1")) return;

    const STORAGE_KEY = "weg-design-theme";

    const DEFAULTS = {
        navy: "#0f172a",
        navyLight: "#1e293b",
        primary: "#1e40af",
        primaryHover: "#1d4ed8",
        accent: "#6366f1",
        text: "#0f172a",
        textMuted: "#64748b",
        surface: "#ffffff",
        surfaceMuted: "#f1f5f9",
        border: "#e2e8f0",
        fontSans: "Plus Jakarta Sans",
        fontDisplay: "Outfit",
        fontSizeSm: "0.875rem",
        fontSizeBase: "1rem",
        fontSizeLg: "1.125rem",
        fontSizeXl: "1.25rem",
        fontSize2xl: "1.5rem",
        fontSize3xl: "2rem",
        spaceXs: "0.25rem",
        spaceSm: "0.5rem",
        spaceMd: "1rem",
        spaceLg: "1.5rem",
        spaceXl: "2rem",
        space2xl: "3rem",
        space3xl: "4rem",
        sectionPadding: "2rem",
        radiusSm: "6px",
        radiusMd: "12px",
        radiusLg: "20px",
    };

    function hexToRgba(hex, alpha) {
        const n = parseInt(hex.slice(1), 16);
        const r = (n >> 16) & 255;
        const g = (n >> 8) & 255;
        const b = n & 255;
        return "rgba(" + r + "," + g + "," + b + "," + alpha + ")";
    }

    function applyVar(name, value) {
        document.documentElement.style.setProperty("--" + name, value);
    }

    function applyTheme(data) {
        const d = data || DEFAULTS;
        applyVar("navy", d.navy);
        applyVar("navy-light", d.navyLight);
        applyVar("primary", d.primary);
        applyVar("primary-hover", d.primaryHover);
        applyVar("accent", d.accent);
        applyVar("accent-soft", hexToRgba(d.accent, 0.12));
        applyVar("accent-glow", hexToRgba(d.accent, 0.35));
        applyVar("text", d.text);
        applyVar("text-muted", d.textMuted);
        applyVar("surface", d.surface);
        applyVar("surface-muted", d.surfaceMuted);
        applyVar("border", d.border);
        applyVar("font-sans", d.fontSans + ", system-ui, -apple-system, sans-serif");
        applyVar("font-display", d.fontDisplay + ", var(--font-sans)");
        applyVar("font-size-sm", d.fontSizeSm);
        applyVar("font-size-base", d.fontSizeBase);
        applyVar("font-size-lg", d.fontSizeLg);
        applyVar("font-size-xl", d.fontSizeXl);
        applyVar("font-size-2xl", d.fontSize2xl);
        applyVar("font-size-3xl", d.fontSize3xl);
        applyVar("space-xs", d.spaceXs);
        applyVar("space-sm", d.spaceSm);
        applyVar("space-md", d.spaceMd);
        applyVar("space-lg", d.spaceLg);
        applyVar("space-xl", d.spaceXl);
        applyVar("space-2xl", d.space2xl);
        applyVar("space-3xl", d.space3xl);
        applyVar("section-padding", d.sectionPadding);
        applyVar("radius-sm", d.radiusSm);
        applyVar("radius-md", d.radiusMd);
        applyVar("radius-lg", d.radiusLg);
    }

    function getTheme() {
        const root = getComputedStyle(document.documentElement);
        return {
            navy: root.getPropertyValue("--navy").trim() || DEFAULTS.navy,
            navyLight: root.getPropertyValue("--navy-light").trim() || DEFAULTS.navyLight,
            primary: root.getPropertyValue("--primary").trim() || DEFAULTS.primary,
            primaryHover: root.getPropertyValue("--primary-hover").trim() || DEFAULTS.primaryHover,
            accent: root.getPropertyValue("--accent").trim() || DEFAULTS.accent,
            text: root.getPropertyValue("--text").trim() || DEFAULTS.text,
            textMuted: root.getPropertyValue("--text-muted").trim() || DEFAULTS.textMuted,
            surface: root.getPropertyValue("--surface").trim() || DEFAULTS.surface,
            surfaceMuted: root.getPropertyValue("--surface-muted").trim() || DEFAULTS.surfaceMuted,
            border: root.getPropertyValue("--border").trim() || DEFAULTS.border,
            fontSans: (root.getPropertyValue("--font-sans").trim() || DEFAULTS.fontSans).split(",")[0].replace(/^["']|["']$/g, ""),
            fontDisplay: (root.getPropertyValue("--font-display").trim() || DEFAULTS.fontDisplay).split(",")[0].replace(/^["']|["']$/g, ""),
            fontSizeSm: root.getPropertyValue("--font-size-sm").trim() || DEFAULTS.fontSizeSm,
            fontSizeBase: root.getPropertyValue("--font-size-base").trim() || DEFAULTS.fontSizeBase,
            fontSizeLg: root.getPropertyValue("--font-size-lg").trim() || DEFAULTS.fontSizeLg,
            fontSizeXl: root.getPropertyValue("--font-size-xl").trim() || DEFAULTS.fontSizeXl,
            fontSize2xl: root.getPropertyValue("--font-size-2xl").trim() || DEFAULTS.fontSize2xl,
            fontSize3xl: root.getPropertyValue("--font-size-3xl").trim() || DEFAULTS.fontSize3xl,
            spaceXs: root.getPropertyValue("--space-xs").trim() || DEFAULTS.spaceXs,
            spaceSm: root.getPropertyValue("--space-sm").trim() || DEFAULTS.spaceSm,
            spaceMd: root.getPropertyValue("--space-md").trim() || DEFAULTS.spaceMd,
            spaceLg: root.getPropertyValue("--space-lg").trim() || DEFAULTS.spaceLg,
            spaceXl: root.getPropertyValue("--space-xl").trim() || DEFAULTS.spaceXl,
            space2xl: root.getPropertyValue("--space-2xl").trim() || DEFAULTS.space2xl,
            space3xl: root.getPropertyValue("--space-3xl").trim() || DEFAULTS.space3xl,
            sectionPadding: root.getPropertyValue("--section-padding").trim() || DEFAULTS.sectionPadding,
            radiusSm: root.getPropertyValue("--radius-sm").trim() || DEFAULTS.radiusSm,
            radiusMd: root.getPropertyValue("--radius-md").trim() || DEFAULTS.radiusMd,
            radiusLg: root.getPropertyValue("--radius-lg").trim() || DEFAULTS.radiusLg,
        };
    }

    function saveToStorage() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(getTheme()));
        } catch (e) {}
    }

    function loadFromStorage() {
        try {
            const s = localStorage.getItem(STORAGE_KEY);
            if (s) applyTheme(JSON.parse(s));
        } catch (e) {}
    }

    function createField(parent, label, id, type, value, options) {
        const wrap = document.createElement("div");
        wrap.className = "dt-field";
        const lab = document.createElement("label");
        lab.htmlFor = id;
        lab.textContent = label;
        wrap.appendChild(lab);
        if (type === "color") {
            const inp = document.createElement("input");
            inp.type = "color";
            inp.id = id;
            inp.value = value.replace(/^#/, "").length === 6 ? value : "#0f172a";
            inp.addEventListener("input", function () {
                applyVar(options.varName, inp.value);
                if (options.derived) options.derived.forEach(function (o) {
                    applyVar(o.name, hexToRgba(inp.value, o.alpha));
                });
            });
            wrap.appendChild(inp);
            const hex = document.createElement("input");
            hex.type = "text";
            hex.className = "dt-hex";
            hex.value = value;
            hex.placeholder = "#000000";
            hex.addEventListener("input", function () {
                if (/^#[0-9A-Fa-f]{6}$/.test(hex.value)) {
                    inp.value = hex.value;
                    applyVar(options.varName, hex.value);
                    if (options.derived) options.derived.forEach(function (o) {
                        applyVar(o.name, hexToRgba(hex.value, o.alpha));
                    });
                }
            });
            inp.addEventListener("input", function () {
                hex.value = inp.value;
            });
            wrap.appendChild(hex);
        } else if (type === "select") {
            const sel = document.createElement("select");
            sel.id = id;
            options.choices.forEach(function (c) {
                const opt = document.createElement("option");
                opt.value = c.value;
                opt.textContent = c.label;
                if (c.value === value) opt.selected = true;
                sel.appendChild(opt);
            });
            sel.addEventListener("change", function () {
                var val = options.suffix ? '"' + sel.value + '"' + options.suffix : sel.value;
                applyVar(options.varName, val);
            });
            wrap.appendChild(sel);
        } else {
            const inp = document.createElement("input");
            inp.type = type;
            inp.id = id;
            inp.value = value;
            if (type === "number") {
                inp.min = options.min != null ? options.min : 0;
                inp.step = options.step != null ? options.step : "any";
            }
            inp.addEventListener("input", function () {
                const v = type === "number" ? inp.value + (options.unit || "rem") : inp.value;
                applyVar(options.varName, v);
            });
            wrap.appendChild(inp);
            if (options.unit) {
                const unit = document.createElement("span");
                unit.className = "dt-unit";
                unit.textContent = options.unit;
                wrap.appendChild(unit);
            }
        }
        parent.appendChild(wrap);
    }

    function createSection(panel, title, fields) {
        const section = document.createElement("div");
        section.className = "dt-section";
        const heading = document.createElement("h3");
        heading.textContent = title;
        section.appendChild(heading);
        fields.forEach(function (f) {
            createField(section, f.label, f.id, f.type, f.value, f.options);
        });
        panel.appendChild(section);
    }

    function injectStyles() {
        const style = document.createElement("style");
        style.id = "design-tool-styles";
        style.textContent =
            "#design-tool-root{--dt-bg:#1e293b;--dt-surface:#334155;--dt-text:#f1f5f9;--dt-border:#475569;--dt-accent:#6366f1;}" +
            "#design-tool-root *{box-sizing:border-box;}" +
            "#design-tool-root{position:fixed;top:0;right:0;bottom:0;width:320px;max-width:100%;background:var(--dt-bg);color:var(--dt-text);font-family:system-ui,sans-serif;font-size:14px;z-index:9999;box-shadow:-4px 0 24px rgba(0,0,0,0.3);display:flex;flex-direction:column;overflow:hidden;}" +
            "#design-tool-root.dt-closed{width:0;min-width:0;box-shadow:none;}" +
            ".dt-tab{position:fixed;top:50%;right:0;transform:translateY(-50%);width:36px;height:80px;background:var(--dt-bg);border:1px solid var(--dt-border);border-right:none;border-radius:8px 0 0 8px;cursor:pointer;z-index:10000;display:flex;align-items:center;justify-content:center;writing-mode:vertical-rl;text-orientation:mixed;letter-spacing:0.1em;font-weight:600;font-size:11px;}" +
            ".dt-tab:hover{background:var(--dt-surface);}" +
            ".dt-header{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;border-bottom:1px solid var(--dt-border);flex-shrink:0;}" +
            ".dt-header h2{margin:0;font-size:16px;}" +
            ".dt-actions{display:flex;gap:6px;flex-wrap:wrap;}" +
            ".dt-actions button{padding:6px 10px;border:1px solid var(--dt-border);background:var(--dt-surface);color:var(--dt-text);border-radius:6px;cursor:pointer;font-size:12px;}" +
            ".dt-actions button:hover{background:#475569;}" +
            ".dt-actions button.primary{background:var(--dt-accent);border-color:var(--dt-accent);}" +
            ".dt-body{flex:1;overflow-y:auto;padding:12px;}" +
            ".dt-section{margin-bottom:20px;}" +
            ".dt-section h3{margin:0 0 10px 0;font-size:13px;text-transform:uppercase;letter-spacing:0.05em;opacity:0.9;}" +
            ".dt-field{margin-bottom:10px;}" +
            ".dt-field label{display:block;margin-bottom:4px;font-size:12px;opacity:0.9;}" +
            ".dt-field input[type=color]{width:40px;height:28px;padding:2px;border:1px solid var(--dt-border);border-radius:4px;cursor:pointer;vertical-align:middle;}" +
            ".dt-field input[type=text].dt-hex{width:80px;margin-left:8px;padding:4px 6px;border:1px solid var(--dt-border);border-radius:4px;background:var(--dt-surface);color:var(--dt-text);font-size:12px;}" +
            ".dt-field input[type=number]{width:70px;padding:4px 6px;border:1px solid var(--dt-border);border-radius:4px;background:var(--dt-surface);color:var(--dt-text);}" +
            ".dt-field select{width:100%;padding:6px 8px;border:1px solid var(--dt-border);border-radius:4px;background:var(--dt-surface);color:var(--dt-text);}" +
            ".dt-unit{margin-left:4px;font-size:12px;opacity:0.8;}" +
            ".dt-export-wrap{display:flex;gap:6px;margin-top:8px;}" +
            ".dt-export-wrap textarea{width:100%;height:80px;padding:8px;border:1px solid var(--dt-border);border-radius:4px;background:var(--dt-surface);color:var(--dt-text);font-size:11px;resize:vertical;}" +
            ".dt-import-actions{display:flex;gap:6px;margin-top:6px;}";
        document.head.appendChild(style);
    }

    function buildPanel(root) {
        const theme = getTheme();

        const tab = document.createElement("button");
        tab.type = "button";
        tab.className = "dt-tab";
        tab.setAttribute("aria-label", "Open design tool");
        tab.textContent = "Design";

        const header = document.createElement("div");
        header.className = "dt-header";
        const title = document.createElement("h2");
        title.textContent = "Design tool";
        header.appendChild(title);
        const actions = document.createElement("div");
        actions.className = "dt-actions";
        const btnSave = document.createElement("button");
        btnSave.textContent = "Save";
        btnSave.className = "primary";
        btnSave.addEventListener("click", function () {
            saveToStorage();
            btnSave.textContent = "Saved!";
            setTimeout(function () {
                btnSave.textContent = "Save";
            }, 1500);
        });
        const btnReset = document.createElement("button");
        btnReset.textContent = "Reset";
        btnReset.addEventListener("click", function () {
            try {
                localStorage.removeItem(STORAGE_KEY);
            } catch (e) {}
            applyTheme(DEFAULTS);
            location.reload();
        });
        actions.appendChild(btnSave);
        actions.appendChild(btnReset);
        header.appendChild(actions);

        const body = document.createElement("div");
        body.className = "dt-body";
        const form = document.createElement("form");
        form.id = "design-tool-form";

        var presets = {
            Default: DEFAULTS,
            "Dark accent": Object.assign({}, DEFAULTS, { accent: "#818cf8", primary: "#3730a3", primaryHover: "#4338ca" }),
            Warm: Object.assign({}, DEFAULTS, { navy: "#1c1917", navyLight: "#292524", primary: "#b45309", primaryHover: "#d97706", accent: "#ea580c" }),
            Ocean: Object.assign({}, DEFAULTS, { primary: "#0e7490", primaryHover: "#0d9488", accent: "#06b6d4" }),
        };
        var presetSection = document.createElement("div");
        presetSection.className = "dt-section";
        presetSection.innerHTML = "<h3>Presets</h3>";
        var presetWrap = document.createElement("div");
        presetWrap.className = "dt-export-wrap";
        Object.keys(presets).forEach(function (name) {
            var btn = document.createElement("button");
            btn.type = "button";
            btn.textContent = name;
            btn.addEventListener("click", function () {
                applyTheme(presets[name]);
            });
            presetWrap.appendChild(btn);
        });
        presetSection.appendChild(presetWrap);
        form.appendChild(presetSection);

        createSection(form, "Colors", [
            { label: "Navy", id: "c-navy", type: "color", value: theme.navy, options: { varName: "navy" } },
            { label: "Navy light", id: "c-navy-light", type: "color", value: theme.navyLight, options: { varName: "navy-light" } },
            { label: "Primary", id: "c-primary", type: "color", value: theme.primary, options: { varName: "primary" } },
            { label: "Primary hover", id: "c-primary-hover", type: "color", value: theme.primaryHover, options: { varName: "primary-hover" } },
            {
                label: "Accent",
                id: "c-accent",
                type: "color",
                value: theme.accent,
                options: {
                    varName: "accent",
                    derived: [
                        { name: "accent-soft", alpha: 0.12 },
                        { name: "accent-glow", alpha: 0.35 },
                    ],
                },
            },
            { label: "Text", id: "c-text", type: "color", value: theme.text, options: { varName: "text" } },
            { label: "Text muted", id: "c-text-muted", type: "color", value: theme.textMuted, options: { varName: "text-muted" } },
            { label: "Surface", id: "c-surface", type: "color", value: theme.surface, options: { varName: "surface" } },
            { label: "Surface muted", id: "c-surface-muted", type: "color", value: theme.surfaceMuted, options: { varName: "surface-muted" } },
            { label: "Border", id: "c-border", type: "color", value: theme.border, options: { varName: "border" } },
        ]);

        const fontChoices = [
            { value: "Plus Jakarta Sans", label: "Plus Jakarta Sans" },
            { value: "Outfit", label: "Outfit" },
            { value: "Inter", label: "Inter" },
            { value: "Space Grotesk", label: "Space Grotesk" },
            { value: "DM Sans", label: "DM Sans" },
            { value: "system-ui", label: "System UI" },
        ];
        createSection(form, "Typography", [
            { label: "Body font", id: "font-sans", type: "select", value: theme.fontSans, options: { varName: "font-sans", choices: fontChoices, suffix: ", system-ui, -apple-system, sans-serif" } },
            { label: "Heading font", id: "font-display", type: "select", value: theme.fontDisplay, options: { varName: "font-display", choices: fontChoices, suffix: ", var(--font-sans)" } },
            { label: "Font size SM", id: "fs-sm", type: "number", value: parseFloat(theme.fontSizeSm) || 0.875, options: { varName: "font-size-sm", unit: "rem" } },
            { label: "Font size Base", id: "fs-base", type: "number", value: parseFloat(theme.fontSizeBase) || 1, options: { varName: "font-size-base", unit: "rem" } },
            { label: "Font size LG", id: "fs-lg", type: "number", value: parseFloat(theme.fontSizeLg) || 1.125, options: { varName: "font-size-lg", unit: "rem" } },
            { label: "Font size XL", id: "fs-xl", type: "number", value: parseFloat(theme.fontSizeXl) || 1.25, options: { varName: "font-size-xl", unit: "rem" } },
            { label: "Font size 2XL", id: "fs-2xl", type: "number", value: parseFloat(theme.fontSize2xl) || 1.5, options: { varName: "font-size-2xl", unit: "rem" } },
            { label: "Font size 3XL", id: "fs-3xl", type: "number", value: parseFloat(theme.fontSize3xl) || 2, options: { varName: "font-size-3xl", unit: "rem" } },
        ]);

        createSection(form, "Spacing", [
            { label: "Space XS", id: "sp-xs", type: "number", value: parseFloat(theme.spaceXs) || 0.25, options: { varName: "space-xs", unit: "rem" } },
            { label: "Space SM", id: "sp-sm", type: "number", value: parseFloat(theme.spaceSm) || 0.5, options: { varName: "space-sm", unit: "rem" } },
            { label: "Space MD", id: "sp-md", type: "number", value: parseFloat(theme.spaceMd) || 1, options: { varName: "space-md", unit: "rem" } },
            { label: "Space LG", id: "sp-lg", type: "number", value: parseFloat(theme.spaceLg) || 1.5, options: { varName: "space-lg", unit: "rem" } },
            { label: "Space XL", id: "sp-xl", type: "number", value: parseFloat(theme.spaceXl) || 2, options: { varName: "space-xl", unit: "rem" } },
            { label: "Space 2XL", id: "sp-2xl", type: "number", value: parseFloat(theme.space2xl) || 3, options: { varName: "space-2xl", unit: "rem" } },
            { label: "Space 3XL", id: "sp-3xl", type: "number", value: parseFloat(theme.space3xl) || 4, options: { varName: "space-3xl", unit: "rem" } },
            { label: "Section padding", id: "sp-section", type: "number", value: parseFloat(theme.sectionPadding) || 2, options: { varName: "section-padding", unit: "rem" } },
        ]);

        createSection(form, "Border radius", [
            { label: "Radius SM (px)", id: "r-sm", type: "number", value: parseInt(theme.radiusSm, 10) || 6, options: { varName: "radius-sm", unit: "px" } },
            { label: "Radius MD (px)", id: "r-md", type: "number", value: parseInt(theme.radiusMd, 10) || 12, options: { varName: "radius-md", unit: "px" } },
            { label: "Radius LG (px)", id: "r-lg", type: "number", value: parseInt(theme.radiusLg, 10) || 20, options: { varName: "radius-lg", unit: "px" } },
        ]);

        const exportSection = document.createElement("div");
        exportSection.className = "dt-section";
        exportSection.innerHTML = "<h3>Export / Import</h3>";
        const exportWrap = document.createElement("div");
        exportWrap.className = "dt-export-wrap";
        const textarea = document.createElement("textarea");
        textarea.placeholder = "Paste theme JSON here to import, or copy from below after Export.";
        const btnExport = document.createElement("button");
        btnExport.type = "button";
        btnExport.textContent = "Export JSON";
        btnExport.addEventListener("click", function () {
            textarea.value = JSON.stringify(getTheme(), null, 2);
        });
        const btnImport = document.createElement("button");
        btnImport.type = "button";
        btnImport.textContent = "Import JSON";
        btnImport.addEventListener("click", function () {
            try {
                const data = JSON.parse(textarea.value);
                applyTheme(data);
            } catch (e) {
                textarea.placeholder = "Invalid JSON";
            }
        });
        const importActions = document.createElement("div");
        importActions.className = "dt-import-actions";
        importActions.appendChild(btnExport);
        importActions.appendChild(btnImport);
        exportWrap.appendChild(textarea);
        exportWrap.appendChild(importActions);
        exportSection.appendChild(exportWrap);
        form.appendChild(exportSection);

        body.appendChild(form);
        root.appendChild(header);
        root.appendChild(body);

        tab.addEventListener("click", function () {
            root.classList.toggle("dt-closed");
        });
        root.insertBefore(tab, header);
    }

    function init() {
        loadFromStorage();
        injectStyles();
        const root = document.createElement("div");
        root.id = "design-tool-root";
        document.body.appendChild(root);
        buildPanel(root);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
