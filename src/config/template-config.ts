import { HUSMERK_BRAND } from "./brand";
import type { TemplateConfig, TemplateConfigField } from "../core/types";

export const DEFAULT_TEMPLATE_CONFIG: TemplateConfig = {
  brandName: HUSMERK_BRAND.name,
  brandUrl: HUSMERK_BRAND.url,
  tagline: HUSMERK_BRAND.tagline,
  primaryColor: "#2563eb",
  secondaryColor: "#0f172a",
  accentColor: "#14b8a6",
  canvasColor: "#f8fafc",
  surfaceColor: "#ffffff",
  textColor: "#0f172a",
  mutedTextColor: "#64748b",
  headerColor: "#ffffff",
  footerColor: "#0f172a",
  headingFont: "Inter, ui-sans-serif, system-ui, sans-serif",
  bodyFont: "Inter, ui-sans-serif, system-ui, sans-serif",
  radius: "18px",
  contentWidth: "1180px",
  heroImage:
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80",
  galleryImages: [
    "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80"
  ],
  ctaLabel: "Start building",
  ctaHref: "https://web-builder.husmerk.com/",
  secondaryCtaLabel: "View templates",
  secondaryCtaHref: "#templates",
  contactEmail: "support@husmerk.com",
  phone: "+1 555 010 2048",
  address: "Husmerk Digital Studio",
  navigation: [
    { label: "Templates", href: "#templates" },
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact", href: "#contact" }
  ],
  socialLinks: [
    { label: "X", href: "https://web-builder.husmerk.com/" },
    { label: "LinkedIn", href: "https://web-builder.husmerk.com/" },
    { label: "GitHub", href: "https://web-builder.husmerk.com/" }
  ]
};

export const TEMPLATE_CONFIG_FIELDS: TemplateConfigField[] = [
  { key: "brandName", label: "Brand name", type: "text", group: "Brand" },
  { key: "brandUrl", label: "Brand URL", type: "url", group: "Brand" },
  { key: "tagline", label: "Tagline", type: "textarea", group: "Brand" },
  { key: "primaryColor", label: "Primary color", type: "color", group: "Colors" },
  { key: "secondaryColor", label: "Secondary color", type: "color", group: "Colors" },
  { key: "accentColor", label: "Accent color", type: "color", group: "Colors" },
  { key: "headerColor", label: "Header color", type: "color", group: "Colors" },
  { key: "footerColor", label: "Footer color", type: "color", group: "Colors" },
  { key: "canvasColor", label: "Page background", type: "color", group: "Colors" },
  { key: "headingFont", label: "Heading font", type: "font", group: "Typography" },
  { key: "bodyFont", label: "Body font", type: "font", group: "Typography" },
  { key: "heroImage", label: "Hero image", type: "image", group: "Media" },
  { key: "galleryImages", label: "Gallery images", type: "image-list", group: "Media" },
  { key: "ctaLabel", label: "Primary CTA label", type: "text", group: "Links" },
  { key: "ctaHref", label: "Primary CTA link", type: "url", group: "Links" },
  { key: "secondaryCtaLabel", label: "Secondary CTA label", type: "text", group: "Links" },
  { key: "secondaryCtaHref", label: "Secondary CTA link", type: "url", group: "Links" },
  { key: "navigation", label: "Navigation links", type: "link-list", group: "Links" },
  { key: "socialLinks", label: "Social links", type: "link-list", group: "Links" },
  { key: "contactEmail", label: "Contact email", type: "email", group: "Contact" },
  { key: "phone", label: "Phone", type: "text", group: "Contact" },
  { key: "address", label: "Address", type: "textarea", group: "Contact" }
];
