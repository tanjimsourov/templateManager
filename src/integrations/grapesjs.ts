import { allHusmerkTemplates } from "../templates/generatedRegistry";
import { filterTemplates, findTemplateBySlug } from "../core/registry";
import type { HusmerkTemplateDefinition, TemplateConfig, TemplateListOptions } from "../core/types";

interface GrapesBlockManagerLike {
  add: (id: string, block: Record<string, unknown>) => void;
  remove?: (id: string) => void;
}

interface GrapesEditorLike {
  BlockManager: GrapesBlockManagerLike;
  addComponents?: (html: string) => unknown;
  setStyle?: (css: string) => void;
  getCss?: () => string;
}

export interface RegisterHusmerkTemplateBlocksOptions extends TemplateListOptions {
  config?: Partial<TemplateConfig>;
  brand?: string;
  brandUrl?: string;
  categoryLabel?: string;
  blockPrefix?: string;
  replaceExisting?: boolean;
  includeAttribution?: boolean;
}

function blockMedia(template: HusmerkTemplateDefinition) {
  return `
    <div style="height:72px;border-radius:8px;overflow:hidden;background:#0f172a;position:relative">
      <img src="${template.thumbnail}" alt="" style="width:100%;height:100%;object-fit:cover;opacity:.72" />
      <span style="position:absolute;left:8px;bottom:7px;color:#fff;font-size:10px;font-weight:700">${template.category}</span>
    </div>
  `;
}

export function registerHusmerkTemplateBlocks(
  editor: GrapesEditorLike,
  options: RegisterHusmerkTemplateBlocksOptions = {}
) {
  const prefix = options.blockPrefix || "husmerk-template-";
  const templates = filterTemplates(allHusmerkTemplates, options);
  templates.forEach((template) => {
    const blockId = `${prefix}${template.slug}`;
    if (options.replaceExisting) {
      editor.BlockManager.remove?.(blockId);
    }
    const rendered = template.render({
      includeAttribution: options.includeAttribution,
      config: {
        ...(options.config || {}),
        ...(options.brand ? { brandName: options.brand } : {}),
        ...(options.brandUrl ? { brandUrl: options.brandUrl } : {})
      }
    });
    editor.BlockManager.add(blockId, {
      label: template.name,
      category: options.categoryLabel || `Husmerk ${template.category}`,
      media: blockMedia(template),
      content: `${rendered.html}<style>${rendered.css}</style>`,
      attributes: {
        class: "husmerk-template-block",
        title: template.attribution
      }
    });
  });
  return templates;
}

export function insertHusmerkTemplateIntoEditor(
  editor: GrapesEditorLike,
  slug: string,
  config?: Partial<TemplateConfig>
) {
  const template = findTemplateBySlug(allHusmerkTemplates, slug);
  if (!template) return false;
  const rendered = template.render({ config });
  editor.addComponents?.(rendered.html);
  if (editor.setStyle) {
    const existingCss = editor.getCss?.() || "";
    editor.setStyle(existingCss ? `${existingCss}\n${rendered.css}` : rendered.css);
  }
  return true;
}
