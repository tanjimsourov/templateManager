# Husmerk TemplateManager implementation commands
# Run from: C:\Users\spicy\Documents\projects\website\web-site builder\TemplateManager

$ErrorActionPreference = "Stop"

Set-Location "C:\Users\spicy\Documents\projects\website\web-site builder\TemplateManager"

# Generate 500+ original Husmerk TSX templates inspired by the approved open-source repo list.
# Brand rule: use Husmerk, https://web-builder.husmerk.com/
# Copyright rule: do not copy third-party markup/assets/logos/copy; rewrite as original Husmerk code and keep attribution metadata.
npm run download:sources
npm run convert:legacy
npm run generate:templates

# Optional package checks when dependencies are installed.
npm run typecheck

# Create zip of this command bundle for repeatable implementation.
npm run pack:commands

# Frontend integration note:
# In Frontend-Husmerk, import registerHusmerkTemplateBlocks from this package and call it after grapesjs.init(editor).
