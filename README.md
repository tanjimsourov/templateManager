# Husmerk TemplateManager

Reusable template package for `Frontend-Husmerk`. This directory is not an app. It exports TSX templates, configuration schemas, HTML/CSS renderers, and GrapesJS adapters that the real editor can import.

## What Is Included

- 516 generated TSX template modules under `src/templates/*`.
- Central brand/config files for Husmerk defaults.
- Editable fields for color, images, fonts, header/footer colors, navigation, CTA links, contact details, and social links.
- Render helpers that return `{ html, css, js, builder_data }` for your current editor/canvas.
- GrapesJS block registration helpers for direct frontend wiring.
- Source attribution metadata for the open-source repositories you listed.
- Safe-path metadata on every template: source repos are reference-only, while code, class names, layout rules, styling, copy, and media are rebuilt for Husmerk.

## Commands

```powershell
npm run download:sources
npm run convert:legacy
npm run generate:templates
npm run pack:commands
```

`download:sources` clones the listed GitHub repositories into `references/open-source/` for reference only. `convert:legacy` scans those downloads for old technology such as jQuery, Bootstrap, inline scripts, and static HTML structure, then writes a conversion manifest. The production templates stay in our own Husmerk TSX/rendering system.

The generated command bundle is written to `dist/husmerk-template-implementation-commands.zip`.

## Frontend Wiring Example

```tsx
import { registerHusmerkTemplateBlocks } from "@husmerk/template-manager/grapesjs";

registerHusmerkTemplateBlocks(editor, {
  brand: "Husmerk",
  brandUrl: "https://web-builder.husmerk.com/",
  limit: 500
});
```

If you render the exported TSX preview components directly, add this package to the frontend Tailwind scan list:

```ts
content: [
  "./pages/**/*.{js,ts,jsx,tsx,mdx}",
  "./components/**/*.{js,ts,jsx,tsx,mdx}",
  "./app/**/*.{js,ts,jsx,tsx,mdx}",
  "../TemplateManager/src/**/*.{ts,tsx}"
]
```

The GrapesJS/editor render path does not require Tailwind scanning because it returns standalone HTML and CSS.

## Source Policy

The templates are original Husmerk implementations inspired by public open-source template categories. They do not copy repository markup, jQuery plugins, Bootstrap page compositions, brand assets, logos, images, or proprietary copy. Keep source URLs visible in admin/internal audit views only.
