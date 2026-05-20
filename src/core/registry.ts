import type { HusmerkTemplateDefinition, TemplateListOptions } from "./types";

export function filterTemplates(templates: HusmerkTemplateDefinition[], options: TemplateListOptions = {}) {
  const search = options.search?.trim().toLowerCase();
  const filtered = templates.filter((template) => {
    if (options.category && template.category !== options.category) return false;
    if (options.sourceKey && template.sourceKey !== options.sourceKey) return false;
    if (!search) return true;
    const haystack = [template.name, template.slug, template.category, template.sourceName, ...template.tags]
      .join(" ")
      .toLowerCase();
    return haystack.includes(search);
  });
  return typeof options.limit === "number" ? filtered.slice(0, options.limit) : filtered;
}

export function findTemplateBySlug(templates: HusmerkTemplateDefinition[], slug: string) {
  return templates.find((template) => template.slug === slug) || null;
}

export function groupTemplatesByCategory(templates: HusmerkTemplateDefinition[]) {
  return templates.reduce<Record<string, HusmerkTemplateDefinition[]>>((groups, template) => {
    groups[template.category] ||= [];
    groups[template.category].push(template);
    return groups;
  }, {});
}
