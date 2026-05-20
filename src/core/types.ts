import type { ComponentType, CSSProperties } from "react";

export type TemplateCategory =
  | "business"
  | "landing"
  | "saas"
  | "portfolio"
  | "ecommerce"
  | "fashion"
  | "medical"
  | "travel"
  | "restaurant"
  | "real-estate"
  | "automotive"
  | "finance"
  | "education";

export type TemplateTone = "bold" | "editorial" | "minimal" | "premium" | "playful" | "technical";

export type TemplateLayout =
  | "split-hero"
  | "centered-hero"
  | "media-led"
  | "dashboard"
  | "catalog"
  | "story"
  | "conversion";

export type TemplateConfigFieldType =
  | "text"
  | "textarea"
  | "url"
  | "email"
  | "color"
  | "font"
  | "image"
  | "image-list"
  | "link-list"
  | "number"
  | "select"
  | "toggle";

export interface EditableLink {
  label: string;
  href: string;
  target?: "_self" | "_blank";
}

export interface HusmerkBrandProfile {
  name: string;
  url: string;
  tagline: string;
  description: string;
  supportEmail: string;
  logoText: string;
  poweredBy: string;
}

export interface TemplateSourceDefinition {
  key: string;
  name: string;
  repoUrl: string;
  categoryFocus: string[];
  licenseLabel: string;
  adaptationNote: string;
}

export interface TemplateSafePathMetadata {
  sourceUse: "reference-only";
  codePolicy: string;
  assetPolicy: string;
  stylePolicy: string;
}

export interface TemplateConfig {
  brandName: string;
  brandUrl: string;
  tagline: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  canvasColor: string;
  surfaceColor: string;
  textColor: string;
  mutedTextColor: string;
  headerColor: string;
  footerColor: string;
  headingFont: string;
  bodyFont: string;
  radius: string;
  contentWidth: string;
  heroImage: string;
  galleryImages: string[];
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  contactEmail: string;
  phone: string;
  address: string;
  navigation: EditableLink[];
  socialLinks: EditableLink[];
}

export interface TemplateConfigField {
  key: keyof TemplateConfig | string;
  label: string;
  type: TemplateConfigFieldType;
  group: "Brand" | "Colors" | "Typography" | "Media" | "Links" | "Contact" | "Advanced";
  options?: Array<{ label: string; value: string }>;
  helpText?: string;
}

export interface TemplateVariantSeed {
  id: string;
  slug: string;
  name: string;
  category: TemplateCategory;
  tone: TemplateTone;
  layout: TemplateLayout;
  sourceKey: string;
  sourceName: string;
  sourceUrl: string;
  licenseLabel: string;
  index: number;
  palette: {
    primary: string;
    secondary: string;
    accent: string;
    canvas: string;
    surface: string;
    footer: string;
  };
  image: string;
  industry: string;
  elements?: TemplateEditableElements;
  safePath?: TemplateSafePathMetadata;
}

export interface TemplateActionElement {
  label: string;
  href: string;
}

export interface TemplateCardElement {
  title: string;
  body: string;
  label?: string;
}

export interface TemplateMetricElement {
  value: string;
  label: string;
}

export interface TemplateImageElement {
  src: string;
  alt: string;
}

export interface TemplatePricingElement {
  name: string;
  price: string;
  description: string;
  actionLabel: string;
}

export interface TemplateTestimonialElement {
  quote: string;
  author: string;
  role: string;
}

export interface TemplateFooterColumnElement {
  title: string;
  links: EditableLink[];
}

export interface TemplateEditableElements {
  header: {
    logoLabel: string;
    nav: EditableLink[];
    action: TemplateActionElement;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subhead: string;
    primaryAction: TemplateActionElement;
    secondaryAction: TemplateActionElement;
    image: TemplateImageElement;
    floatingCardTitle: string;
    floatingCardBody: string;
  };
  features: {
    eyebrow: string;
    title: string;
    body: string;
    cards: TemplateCardElement[];
  };
  showcase: {
    eyebrow: string;
    title: string;
    body: string;
    images: TemplateImageElement[];
    metrics: TemplateMetricElement[];
  };
  pricing: {
    plans: TemplatePricingElement[];
  };
  testimonials: TemplateTestimonialElement[];
  cta: {
    title: string;
    body: string;
    action: TemplateActionElement;
  };
  footer: {
    brandSummary: string;
    columns: TemplateFooterColumnElement[];
  };
}

export interface TemplateRenderOptions {
  config?: Partial<TemplateConfig>;
  mode?: "next" | "grapesjs" | "static";
  includeAttribution?: boolean;
}

export interface TemplateRenderResult {
  html: string;
  css: string;
  js: string;
  builder_data: Record<string, unknown>;
  metadata: {
    slug: string;
    category: TemplateCategory;
    sourceKey: string;
    sourceUrl: string;
    licenseLabel: string;
    safePath?: TemplateSafePathMetadata;
  };
}

export interface HusmerkTemplateComponentProps {
  config?: Partial<TemplateConfig>;
  className?: string;
  style?: CSSProperties;
}

export type HusmerkTemplateComponent = ComponentType<HusmerkTemplateComponentProps>;

export interface HusmerkTemplateDefinition {
  id: string;
  slug: string;
  name: string;
  category: TemplateCategory;
  tone: TemplateTone;
  layout: TemplateLayout;
  version: string;
  author: "Husmerk";
  sourceKey: string;
  sourceName: string;
  sourceUrl: string;
  licenseLabel: string;
  safePath: TemplateSafePathMetadata;
  attribution: string;
  originalWorkPolicy: string;
  tags: string[];
  thumbnail: string;
  defaultConfig: TemplateConfig;
  editableFields: TemplateConfigField[];
  configSchema: {
    version: number;
    fields: TemplateConfigField[];
  };
  Component: HusmerkTemplateComponent;
  render: (options?: TemplateRenderOptions) => TemplateRenderResult;
}

export interface TemplateListOptions {
  category?: TemplateCategory;
  sourceKey?: string;
  search?: string;
  limit?: number;
}
