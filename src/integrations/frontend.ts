import { allHusmerkTemplates } from "../templates/generatedRegistry";
import { filterTemplates, findTemplateBySlug, groupTemplatesByCategory } from "../core/registry";
import type { TemplateConfig, TemplateListOptions } from "../core/types";

export function listHusmerkTemplates(options?: TemplateListOptions) {
  return filterTemplates(allHusmerkTemplates, options);
}

export function getHusmerkTemplate(slug: string) {
  return findTemplateBySlug(allHusmerkTemplates, slug);
}

export function getHusmerkTemplateGroups() {
  return groupTemplatesByCategory(allHusmerkTemplates);
}

export function renderHusmerkTemplate(slug: string, config?: Partial<TemplateConfig>) {
  const template = getHusmerkTemplate(slug);
  return template?.render({ config }) || null;
}

export function toFrontendBlockTemplates(options?: TemplateListOptions & { config?: Partial<TemplateConfig> }) {
  return listHusmerkTemplates(options).map((template, index) => {
    const rendered = template.render({ config: options?.config });
    return {
      id: index + 1,
      site: null,
      name: template.name,
      category: template.category,
      description: template.attribution,
      thumbnail_url: template.thumbnail,
      builder_data: rendered.builder_data,
      html: rendered.html,
      css: rendered.css,
      is_global: true,
      is_premium: false,
      usage_count: 0,
      status: "published" as const,
      tags: template.tags,
      plan_required: "free" as const,
      author: "Husmerk",
      preview_url: "",
      created_at: new Date(0).toISOString(),
      updated_at: new Date(0).toISOString()
    };
  });
}
