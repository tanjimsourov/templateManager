import { DEFAULT_TEMPLATE_CONFIG } from "../config/template-config";
import type { TemplateConfig } from "./types";

export function escapeHtml(value: string | number | null | undefined) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function escapeAttribute(value: string | number | null | undefined) {
  return escapeHtml(value).replace(/`/g, "&#96;");
}

export function mergeTemplateConfig(overrides?: Partial<TemplateConfig>): TemplateConfig {
  return {
    ...DEFAULT_TEMPLATE_CONFIG,
    ...(overrides || {}),
    navigation: overrides?.navigation || DEFAULT_TEMPLATE_CONFIG.navigation,
    socialLinks: overrides?.socialLinks || DEFAULT_TEMPLATE_CONFIG.socialLinks,
    galleryImages: overrides?.galleryImages || DEFAULT_TEMPLATE_CONFIG.galleryImages
  };
}

export function renderLinks(links: TemplateConfig["navigation"], className: string) {
  return links
    .map(
      (item) =>
        `<a class="${className}" href="${escapeAttribute(item.href)}" target="${escapeAttribute(
          item.target || "_self"
        )}">${escapeHtml(item.label)}</a>`
    )
    .join("");
}

export function toCssVariables(config: TemplateConfig) {
  return `
    --hm-primary:${config.primaryColor};
    --hm-secondary:${config.secondaryColor};
    --hm-accent:${config.accentColor};
    --hm-canvas:${config.canvasColor};
    --hm-surface:${config.surfaceColor};
    --hm-text:${config.textColor};
    --hm-muted:${config.mutedTextColor};
    --hm-header:${config.headerColor};
    --hm-footer:${config.footerColor};
    --hm-heading:${config.headingFont};
    --hm-body:${config.bodyFont};
    --hm-radius:${config.radius};
    --hm-width:${config.contentWidth};
  `;
}
