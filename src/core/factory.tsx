import type { CSSProperties } from "react";

import { TEMPLATE_CONFIG_FIELDS } from "../config/template-config";
import { mergeTemplateConfig, escapeAttribute, escapeHtml, renderLinks, toCssVariables } from "./html";
import type {
  HusmerkTemplateDefinition,
  HusmerkTemplateComponentProps,
  TemplateConfig,
  TemplateEditableElements,
  TemplateSafePathMetadata,
  TemplateRenderOptions,
  TemplateVariantSeed
} from "./types";

const CATEGORY_COPY: Record<string, { eyebrow: string; headline: string; subhead: string; offer: string; proof: string }> = {
  business: {
    eyebrow: "Business growth system",
    headline: "Build a sharper digital presence for serious teams",
    subhead: "A polished, editable website foundation for agencies, service companies, and modern operators.",
    offer: "Strategy, content, conversion sections, and a complete contact flow.",
    proof: "Trusted by teams shipping client-ready pages faster."
  },
  landing: {
    eyebrow: "Launch-ready landing page",
    headline: "Turn attention into qualified action",
    subhead: "A focused conversion page with proof, benefits, pricing, and strong calls to action.",
    offer: "Hero, benefits, social proof, CTA, and FAQ sections.",
    proof: "Designed for campaigns, waitlists, SaaS launches, and lead generation."
  },
  saas: {
    eyebrow: "SaaS growth engine",
    headline: "Present your product with clarity, proof, and momentum",
    subhead: "Showcase features, dashboards, integrations, and pricing in a clean software narrative.",
    offer: "Feature grid, platform metrics, pricing cards, and onboarding CTA.",
    proof: "Built for demos, trials, and product-led growth."
  },
  portfolio: {
    eyebrow: "Creative portfolio",
    headline: "Show the work with a premium editorial rhythm",
    subhead: "A refined portfolio structure for studios, freelancers, creators, and consultants.",
    offer: "Case studies, services, testimonials, and high-impact visuals.",
    proof: "Made to help visitors understand your taste quickly."
  },
  ecommerce: {
    eyebrow: "Commerce storefront",
    headline: "Merchandise products with a clean conversion path",
    subhead: "A store-ready layout for collections, featured products, promotions, and trust signals.",
    offer: "Product highlights, collection blocks, offer banners, and checkout CTAs.",
    proof: "Optimized for browsing, comparison, and repeat shopping."
  },
  fashion: {
    eyebrow: "Fashion retail experience",
    headline: "Create a storefront that feels curated, modern, and shoppable",
    subhead: "Editorial commerce sections for drops, lookbooks, collections, and style-led brands.",
    offer: "Lookbook hero, collection grid, social proof, and limited-drop CTA.",
    proof: "Built for boutiques, apparel labels, and fashion campaigns."
  },
  medical: {
    eyebrow: "Healthcare website",
    headline: "Help patients find care with confidence",
    subhead: "A calm, trustworthy template for clinics, specialists, wellness teams, and health services.",
    offer: "Services, doctors, appointments, insurance notes, and contact details.",
    proof: "Designed for clarity, accessibility, and patient trust."
  },
  travel: {
    eyebrow: "Travel agency",
    headline: "Sell memorable trips with vivid, editable storytelling",
    subhead: "Destination-led sections for packages, tours, experiences, and booking inquiries.",
    offer: "Trip packages, itinerary highlights, reviews, and inquiry CTAs.",
    proof: "Made for agencies, guides, hotels, and destination marketers."
  },
  restaurant: {
    eyebrow: "Restaurant and hospitality",
    headline: "Present the menu, atmosphere, and reservation path beautifully",
    subhead: "A polished food and venue template with menu sections, chef notes, and booking links.",
    offer: "Menu highlights, venue story, private events, and reservation CTA.",
    proof: "Built for restaurants, cafes, catering, and hospitality brands."
  },
  "real-estate": {
    eyebrow: "Real estate agency",
    headline: "Market properties with confidence and local expertise",
    subhead: "Listing-led sections for agents, brokerages, developments, and property campaigns.",
    offer: "Search prompts, featured listings, agent proof, and valuation CTA.",
    proof: "Built for listings, lead capture, and market credibility."
  },
  automotive: {
    eyebrow: "Automotive dealership",
    headline: "Move inventory with a premium dealership experience",
    subhead: "Vehicle showcase sections for new arrivals, financing, service, and test drives.",
    offer: "Inventory cards, finance highlights, service CTA, and appointment flow.",
    proof: "Designed for dealerships, repair shops, rentals, and mobility brands."
  },
  finance: {
    eyebrow: "Finance and banking",
    headline: "Make financial services feel clear, secure, and modern",
    subhead: "A professional finance layout for banking, fintech, advisory, and payment products.",
    offer: "Security proof, product tiers, app features, and consultation CTA.",
    proof: "Built for trust, compliance-aware messaging, and conversion."
  },
  education: {
    eyebrow: "Education platform",
    headline: "Help learners understand the path from interest to enrollment",
    subhead: "A course and institution template for programs, outcomes, instructors, and admissions.",
    offer: "Course tracks, faculty proof, outcomes, and enrollment CTA.",
    proof: "Designed for schools, academies, bootcamps, and online learning."
  }
};

function getCopy(category: string) {
  return CATEGORY_COPY[category] || CATEGORY_COPY.business;
}

function sectionTitle(seed: TemplateVariantSeed, suffix: string) {
  return `${seed.industry} ${suffix}`;
}

function defaultElements(seed: TemplateVariantSeed, config: TemplateConfig): TemplateEditableElements {
  const copy = getCopy(seed.category);
  return {
    header: {
      logoLabel: config.brandName,
      nav: config.navigation,
      action: { label: config.ctaLabel, href: config.ctaHref }
    },
    hero: {
      eyebrow: copy.eyebrow,
      headline: seed.name,
      subhead: `${copy.subhead} ${config.tagline}`,
      primaryAction: { label: config.ctaLabel, href: config.ctaHref },
      secondaryAction: { label: config.secondaryCtaLabel, href: config.secondaryCtaHref },
      image: { src: config.heroImage || seed.image, alt: `${seed.name} preview` },
      floatingCardTitle: sectionTitle(seed, "Launch Kit"),
      floatingCardBody: copy.offer
    },
    features: {
      eyebrow: seed.industry,
      title: copy.headline,
      body: copy.proof,
      cards: [
        {
          title: "Editable visual system",
          body: "Colors, images, fonts, links, header, footer, and content are configurable from your app."
        },
        {
          title: "Responsive by default",
          body: "Every section uses stable layout rules for desktop, tablet, and mobile publishing."
        },
        {
          title: "Editor-ready sections",
          body: "Rendered HTML and CSS are ready for the Husmerk canvas and GrapesJS block manager."
        }
      ]
    },
    showcase: {
      eyebrow: "Offer stack",
      title: sectionTitle(seed, "Experience"),
      body: copy.offer,
      images: (config.galleryImages.length ? config.galleryImages : [config.heroImage, config.heroImage, config.heroImage])
        .slice(0, 3)
        .map((src, index) => ({ src, alt: `${seed.industry} gallery ${index + 1}` })),
      metrics: [
        { value: "7+", label: "Production sections included" },
        { value: "100%", label: "Husmerk branded and editable" }
      ]
    },
    pricing: {
      plans: [
        { name: "Starter", price: "$49", description: "For simple launches and fast validation.", actionLabel: "Choose" },
        { name: "Growth", price: "$149", description: "For teams that need a complete branded page.", actionLabel: "Choose" },
        { name: "Scale", price: "$399", description: "For premium campaigns and advanced services.", actionLabel: "Choose" }
      ]
    },
    testimonials: [
      {
        quote: "The page felt premium immediately and still stayed easy for our team to edit.",
        author: "Marketing Lead",
        role: "Growth team"
      },
      {
        quote: "A strong balance of visual polish, speed, and practical conversion sections.",
        author: "Studio Founder",
        role: "Creative studio"
      },
      {
        quote: "We swapped the images, adjusted colors, and launched the same day.",
        author: "Operations Team",
        role: "Digital operations"
      }
    ],
    cta: {
      title: `Ready to customize this ${seed.industry.toLowerCase()} template?`,
      body: `${config.contactEmail} | ${config.phone} | ${config.address}`,
      action: { label: config.ctaLabel, href: config.ctaHref }
    },
    footer: {
      brandSummary: config.tagline,
      columns: [
        { title: "Navigate", links: config.navigation },
        { title: "Social", links: config.socialLinks },
        {
          title: "Contact",
          links: [
            { label: config.contactEmail, href: `mailto:${config.contactEmail}` },
            { label: config.phone, href: `tel:${config.phone.replace(/[^+\d]/g, "")}` }
          ]
        }
      ]
    }
  };
}

function getElements(seed: TemplateVariantSeed, config: TemplateConfig): TemplateEditableElements {
  return seed.elements || defaultElements(seed, config);
}

const DEFAULT_SAFE_PATH: TemplateSafePathMetadata = {
  sourceUse: "reference-only",
  codePolicy: "Original Husmerk TSX/render code. Do not copy source repository markup, scripts, or components.",
  assetPolicy: "Use Husmerk-owned, user-uploaded, generated, or properly licensed replacement media only.",
  stylePolicy: "Use source repositories only for category research. Rebuild spacing, layout, typography, animation, and visual treatment in Husmerk style."
};

function getSafePath(seed: TemplateVariantSeed): TemplateSafePathMetadata {
  return seed.safePath || DEFAULT_SAFE_PATH;
}

function getToneCss(seed: TemplateVariantSeed) {
  const root = `.hm-template-${seed.slug}`;
  const cssByTone: Record<string, string> = {
    minimal: `
${root}.hm-tone-minimal .hm-card,${root}.hm-tone-minimal .hm-visual{box-shadow:none;border-color:rgba(15,23,42,.11)}
${root}.hm-tone-minimal .hm-icon{border-radius:999px;background:var(--hm-primary)}
${root}.hm-tone-minimal .hm-primary{box-shadow:none;background:var(--hm-primary)}
${root}.hm-tone-minimal .hm-offer{background:var(--hm-surface);border:1px solid rgba(15,23,42,.1)}
`,
    bold: `
${root}.hm-tone-bold .hm-hero{background:linear-gradient(135deg,var(--hm-secondary),color-mix(in srgb,var(--hm-primary) 55%,var(--hm-secondary)));color:#fff}
${root}.hm-tone-bold .hm-hero .hm-h1,${root}.hm-tone-bold .hm-hero .hm-lead{color:#fff}
${root}.hm-tone-bold .hm-card{border:2px solid color-mix(in srgb,var(--hm-primary) 22%,transparent);box-shadow:10px 10px 0 color-mix(in srgb,var(--hm-primary) 18%,transparent)}
${root}.hm-tone-bold .hm-kicker{background:var(--hm-primary);color:#fff}
`,
    editorial: `
${root}.hm-tone-editorial .hm-h1{font-size:clamp(3.2rem,8vw,7.2rem);line-height:.9}
${root}.hm-tone-editorial .hm-section-head{align-items:start;border-bottom:1px solid rgba(15,23,42,.12);padding-bottom:28px}
${root}.hm-tone-editorial .hm-card{box-shadow:none;background:transparent;border-width:0 0 1px;border-radius:0}
${root}.hm-tone-editorial .hm-quote{font-size:1.18rem}
`,
    technical: `
${root}.hm-tone-technical{background-image:linear-gradient(rgba(15,23,42,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(15,23,42,.04) 1px,transparent 1px);background-size:28px 28px}
${root}.hm-tone-technical .hm-card{background:color-mix(in srgb,var(--hm-surface) 88%,var(--hm-canvas));border-color:color-mix(in srgb,var(--hm-primary) 18%,rgba(15,23,42,.1))}
${root}.hm-tone-technical .hm-mark,${root}.hm-tone-technical .hm-icon{border-radius:6px}
${root}.hm-tone-technical .hm-kicker{border-radius:6px}
`,
    playful: `
${root}.hm-tone-playful .hm-card,${root}.hm-tone-playful .hm-visual,${root}.hm-tone-playful .hm-offer{border-radius:34px}
${root}.hm-tone-playful .hm-icon{transform:rotate(-6deg);border-radius:18px 28px 18px 28px}
${root}.hm-tone-playful .hm-primary{background:linear-gradient(135deg,var(--hm-primary),var(--hm-accent))}
${root}.hm-tone-playful .hm-visual{transform:rotate(1deg)}
`,
    premium: `
${root}.hm-tone-premium .hm-card{background:linear-gradient(180deg,#fff,color-mix(in srgb,var(--hm-surface) 86%,var(--hm-canvas)));box-shadow:0 28px 100px rgba(15,23,42,.12)}
${root}.hm-tone-premium .hm-hero{background:radial-gradient(circle at 16% 8%,color-mix(in srgb,var(--hm-primary) 14%,transparent),transparent 36%)}
${root}.hm-tone-premium .hm-visual{box-shadow:0 40px 130px rgba(15,23,42,.2)}
`
  };
  return cssByTone[seed.tone] || cssByTone.premium;
}

function getLayoutCss(seed: TemplateVariantSeed) {
  const root = `.hm-template-${seed.slug}`;
  const cssByLayout: Record<string, string> = {
    "centered-hero": `
${root}.hm-layout-centered-hero .hm-hero-grid{grid-template-columns:1fr;text-align:center;justify-items:center}
${root}.hm-layout-centered-hero .hm-lead{margin-left:auto;margin-right:auto}
${root}.hm-layout-centered-hero .hm-actions{justify-content:center}
${root}.hm-layout-centered-hero .hm-visual{width:min(980px,100%)}
`,
    "split-hero": `
${root}.hm-layout-split-hero .hm-hero-grid{grid-template-columns:minmax(0,1fr) minmax(360px,.9fr)}
${root}.hm-layout-split-hero .hm-visual{clip-path:polygon(8% 0,100% 0,100% 100%,0 100%)}
`,
    "media-led": `
${root}.hm-layout-media-led .hm-hero-grid{grid-template-columns:minmax(360px,.95fr) minmax(0,1.05fr)}
${root}.hm-layout-media-led .hm-visual{order:-1}
${root}.hm-layout-media-led .hm-showcase{grid-template-columns:.9fr 1.1fr}
`,
    dashboard: `
${root}.hm-layout-dashboard .hm-visual{padding:24px;background:linear-gradient(135deg,#101827,#26364d)}
${root}.hm-layout-dashboard .hm-visual img{border-radius:16px;min-height:360px;opacity:.88}
${root}.hm-layout-dashboard .hm-floating-card{left:44px;right:auto;width:min(360px,calc(100% - 88px))}
${root}.hm-layout-dashboard .hm-metric{border-top:0;border-left:4px solid var(--hm-primary)}
`,
    catalog: `
${root}.hm-layout-catalog .hm-grid-3{grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}
${root}.hm-layout-catalog .hm-showcase{grid-template-columns:.75fr 1.25fr}
${root}.hm-layout-catalog .hm-showcase>div:first-child{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
${root}.hm-layout-catalog .hm-showcase img:first-child{grid-column:span 2}
`,
    story: `
${root}.hm-layout-story .hm-section-head{display:grid;grid-template-columns:.8fr 1.2fr;align-items:start}
${root}.hm-layout-story .hm-card{position:relative}
${root}.hm-layout-story .hm-card:before{content:"";position:absolute;left:24px;top:0;width:44px;height:4px;background:var(--hm-primary)}
${root}.hm-layout-story .hm-offer{background:var(--hm-secondary);color:#fff}
${root}.hm-layout-story .hm-offer .hm-h2,${root}.hm-layout-story .hm-offer .hm-muted{color:#fff}
`,
    conversion: `
${root}.hm-layout-conversion .hm-hero{padding-bottom:96px}
${root}.hm-layout-conversion .hm-primary{min-width:172px}
${root}.hm-layout-conversion .hm-card:nth-child(2){transform:translateY(-14px)}
${root}.hm-layout-conversion .hm-cta{text-align:center}
${root}.hm-layout-conversion .hm-cta .hm-actions{justify-content:center}
`
  };
  return cssByLayout[seed.layout] || "";
}

function getCategoryCss(seed: TemplateVariantSeed) {
  const root = `.hm-template-${seed.slug}`;
  const catalogLike = ["ecommerce", "fashion", "real-estate", "automotive"].includes(seed.category);
  const trustLike = ["medical", "finance", "education"].includes(seed.category);
  if (catalogLike) {
    return `
${root}.hm-cat-${seed.category} .hm-price{display:inline-flex;border-radius:999px;background:color-mix(in srgb,var(--hm-primary) 9%,white);padding:8px 14px}
${root}.hm-cat-${seed.category} .hm-showcase img{aspect-ratio:4/3}
`;
  }
  if (trustLike) {
    return `
${root}.hm-cat-${seed.category} .hm-card{border-color:color-mix(in srgb,var(--hm-accent) 18%,rgba(15,23,42,.08))}
${root}.hm-cat-${seed.category} .hm-kicker{color:var(--hm-secondary);background:color-mix(in srgb,var(--hm-accent) 16%,white)}
`;
  }
  return `
${root}.hm-cat-${seed.category} .hm-icon{box-shadow:0 14px 34px color-mix(in srgb,var(--hm-primary) 18%,transparent)}
`;
}

function buildCss(seed: TemplateVariantSeed, config: TemplateConfig) {
  const layoutTone = seed.layout === "dashboard" ? "18px" : "24px";
  return `
.hm-template-${seed.slug}{${toCssVariables(config)}background:var(--hm-canvas);color:var(--hm-text);font-family:var(--hm-body);overflow:hidden}
.hm-template-${seed.slug} *{box-sizing:border-box}
.hm-template-${seed.slug} a{color:inherit}
.hm-template-${seed.slug} img{display:block;max-width:100%}
.hm-shell{width:min(var(--hm-width),calc(100% - 40px));margin:0 auto}
.hm-header{position:sticky;top:0;z-index:20;background:color-mix(in srgb,var(--hm-header) 92%,transparent);backdrop-filter:blur(18px);border-bottom:1px solid rgba(15,23,42,.08)}
.hm-nav{min-height:76px;display:flex;align-items:center;justify-content:space-between;gap:24px}
.hm-logo{display:flex;align-items:center;gap:10px;text-decoration:none;font-weight:900;color:var(--hm-secondary);letter-spacing:0}
.hm-mark{width:38px;height:38px;border-radius:12px;background:linear-gradient(135deg,var(--hm-primary),var(--hm-accent));box-shadow:0 18px 42px color-mix(in srgb,var(--hm-primary) 32%,transparent)}
.hm-links{display:flex;align-items:center;gap:22px}
.hm-link{text-decoration:none;font-size:14px;font-weight:700;color:color-mix(in srgb,var(--hm-text) 72%,white)}
.hm-hero{position:relative;padding:86px 0 70px}
.hm-hero-grid{display:grid;grid-template-columns:${seed.layout === "centered-hero" ? "1fr" : "minmax(0,1.02fr) minmax(360px,.98fr)"};gap:48px;align-items:center}
.hm-kicker{display:inline-flex;align-items:center;gap:10px;width:max-content;border:1px solid color-mix(in srgb,var(--hm-primary) 22%,transparent);background:color-mix(in srgb,var(--hm-primary) 9%,white);color:var(--hm-primary);border-radius:999px;padding:9px 14px;font-size:12px;font-weight:900;text-transform:uppercase;letter-spacing:.14em}
.hm-h1,.hm-h2,.hm-h3{font-family:var(--hm-heading);color:var(--hm-secondary);letter-spacing:0;margin:0}
.hm-h1{font-size:clamp(3rem,7vw,6.5rem);line-height:.95;margin-top:20px;max-width:980px}
.hm-h2{font-size:clamp(2rem,4vw,3.4rem);line-height:1.02}
.hm-h3{font-size:1.12rem;line-height:1.2}
.hm-lead{font-size:clamp(1.02rem,2vw,1.22rem);line-height:1.78;color:var(--hm-muted);max-width:680px;margin:24px 0 0}
.hm-actions{display:flex;flex-wrap:wrap;gap:14px;margin-top:30px}
.hm-button{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:0 22px;border-radius:999px;text-decoration:none;font-weight:900;border:1px solid transparent}
.hm-primary{background:linear-gradient(135deg,var(--hm-primary),color-mix(in srgb,var(--hm-primary) 70%,white));color:white;box-shadow:0 20px 48px color-mix(in srgb,var(--hm-primary) 25%,transparent)}
.hm-secondary{background:var(--hm-surface);color:var(--hm-secondary);border-color:rgba(15,23,42,.12)}
.hm-visual{position:relative;min-height:420px;border-radius:calc(var(--hm-radius) + ${layoutTone});overflow:hidden;background:var(--hm-surface);box-shadow:0 30px 90px rgba(15,23,42,.16);isolation:isolate}
.hm-visual img{width:100%;height:100%;min-height:420px;object-fit:cover}
.hm-visual:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent,rgba(15,23,42,.34))}
.hm-floating-card{position:absolute;left:24px;right:24px;bottom:24px;z-index:2;padding:20px;border-radius:18px;background:rgba(255,255,255,.9);backdrop-filter:blur(18px);box-shadow:0 18px 60px rgba(15,23,42,.22)}
.hm-section{padding:78px 0}
.hm-section-head{display:flex;align-items:end;justify-content:space-between;gap:28px;margin-bottom:34px}
.hm-grid{display:grid;gap:22px}
.hm-grid-3{grid-template-columns:repeat(3,minmax(0,1fr))}
.hm-grid-4{grid-template-columns:repeat(4,minmax(0,1fr))}
.hm-card{border:1px solid rgba(15,23,42,.08);border-radius:var(--hm-radius);background:color-mix(in srgb,var(--hm-surface) 94%,white);padding:24px;box-shadow:0 18px 58px rgba(15,23,42,.07)}
.hm-card strong{display:block;color:var(--hm-secondary);font-size:1.04rem}
.hm-card p,.hm-muted{color:var(--hm-muted);line-height:1.7;margin:10px 0 0}
.hm-icon{width:48px;height:48px;border-radius:14px;background:linear-gradient(135deg,var(--hm-primary),var(--hm-accent));margin-bottom:18px}
.hm-metric{border-top:3px solid var(--hm-primary)}
.hm-metric b{display:block;font-size:clamp(2rem,4vw,3rem);font-family:var(--hm-heading);color:var(--hm-secondary);line-height:1}
.hm-showcase{display:grid;grid-template-columns:1.2fr .8fr;gap:22px}
.hm-showcase img{width:100%;height:100%;min-height:260px;object-fit:cover;border-radius:var(--hm-radius)}
.hm-offer{background:linear-gradient(135deg,color-mix(in srgb,var(--hm-primary) 12%,white),color-mix(in srgb,var(--hm-accent) 12%,white));border-radius:calc(var(--hm-radius) + 10px);padding:42px}
.hm-price{font-family:var(--hm-heading);font-size:2.4rem;color:var(--hm-secondary)}
.hm-quote{font-size:1.04rem;line-height:1.8;color:var(--hm-muted)}
.hm-cta{padding:72px 0;background:linear-gradient(135deg,var(--hm-primary),color-mix(in srgb,var(--hm-secondary) 80%,var(--hm-primary)));color:white}
.hm-cta .hm-h2,.hm-cta p{color:white}
.hm-footer{background:var(--hm-footer);color:rgba(255,255,255,.72);padding:56px 0 28px}
.hm-footer a{text-decoration:none;color:rgba(255,255,255,.72)}
.hm-footer-grid{display:grid;grid-template-columns:1.5fr repeat(3,1fr);gap:30px}
.hm-footer-brand{font-family:var(--hm-heading);font-size:1.3rem;color:white;font-weight:900}
.hm-attribution{font-size:11px;color:rgba(255,255,255,.42);margin-top:28px}
@keyframes hm-rise-${seed.index}{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
.hm-animate{animation:hm-rise-${seed.index} .7s cubic-bezier(.2,.8,.2,1) both}
${getToneCss(seed)}
${getLayoutCss(seed)}
${getCategoryCss(seed)}
@media (max-width:900px){.hm-links{display:none}.hm-hero-grid,.hm-showcase{grid-template-columns:1fr}.hm-grid-3,.hm-grid-4,.hm-footer-grid{grid-template-columns:1fr}.hm-section-head{display:block}.hm-hero{padding-top:58px}.hm-visual,.hm-visual img{min-height:320px}}
`;
}

function buildHtml(seed: TemplateVariantSeed, config: TemplateConfig, includeAttribution: boolean) {
  const elements = getElements(seed, config);
  const nav = renderLinks(elements.header.nav, "hm-link");
  const gallery = elements.showcase.images
    .map((image) => `<img src="${escapeAttribute(image.src)}" alt="${escapeAttribute(image.alt)}" loading="lazy" />`)
    .join("");
  const featureCards = elements.features.cards
    .map(
      (card) =>
        `<article class="hm-card"><span class="hm-icon"></span><strong>${escapeHtml(card.title)}</strong><p>${escapeHtml(card.body)}</p></article>`
    )
    .join("");
  const metrics = elements.showcase.metrics
    .map((metric) => `<div class="hm-card hm-metric"><b>${escapeHtml(metric.value)}</b><p>${escapeHtml(metric.label)}</p></div>`)
    .join("");
  const plans = elements.pricing.plans
    .map(
      (plan, index) =>
        `<article class="hm-card"${index === 1 ? ' style="border-color:var(--hm-primary);box-shadow:0 24px 80px color-mix(in srgb,var(--hm-primary) 18%,transparent)"' : ""}><strong>${escapeHtml(plan.name)}</strong><div class="hm-price">${escapeHtml(plan.price)}</div><p>${escapeHtml(plan.description)}</p><a class="hm-button ${index === 1 ? "hm-primary" : "hm-secondary"}" href="${escapeAttribute(elements.hero.primaryAction.href)}">${escapeHtml(plan.actionLabel)}</a></article>`
    )
    .join("");
  const testimonials = elements.testimonials
    .map(
      (item) =>
        `<article class="hm-card"><p class="hm-quote">"${escapeHtml(item.quote)}"</p><strong>${escapeHtml(item.author)}</strong><p>${escapeHtml(item.role)}</p></article>`
    )
    .join("");
  const footerColumns = elements.footer.columns
    .map((column) => `<div><strong>${escapeHtml(column.title)}</strong><div class="hm-grid">${renderLinks(column.links, "hm-link")}</div></div>`)
    .join("");

  return `
<main class="hm-template-${seed.slug} hm-layout-${seed.layout} hm-tone-${seed.tone} hm-cat-${seed.category}" data-husmerk-template="${escapeAttribute(seed.slug)}" data-source="${escapeAttribute(seed.sourceKey)}" data-source-use="reference-only" data-code-policy="original-husmerk">
  <header class="hm-header">
    <div class="hm-shell hm-nav">
      <a class="hm-logo" href="${escapeAttribute(config.brandUrl)}"><span class="hm-mark"></span><span>${escapeHtml(elements.header.logoLabel)}</span></a>
      <nav class="hm-links">${nav}</nav>
      <a class="hm-button hm-primary" href="${escapeAttribute(elements.header.action.href)}">${escapeHtml(elements.header.action.label)}</a>
    </div>
  </header>
  <section class="hm-hero">
    <div class="hm-shell hm-hero-grid">
      <div class="hm-animate">
        <span class="hm-kicker">${escapeHtml(elements.hero.eyebrow)}</span>
        <h1 class="hm-h1">${escapeHtml(elements.hero.headline)}</h1>
        <p class="hm-lead">${escapeHtml(elements.hero.subhead)}</p>
        <div class="hm-actions">
          <a class="hm-button hm-primary" href="${escapeAttribute(elements.hero.primaryAction.href)}">${escapeHtml(elements.hero.primaryAction.label)}</a>
          <a class="hm-button hm-secondary" href="${escapeAttribute(elements.hero.secondaryAction.href)}">${escapeHtml(elements.hero.secondaryAction.label)}</a>
        </div>
      </div>
      <div class="hm-visual hm-animate">
        <img src="${escapeAttribute(elements.hero.image.src)}" alt="${escapeAttribute(elements.hero.image.alt)}" />
        <div class="hm-floating-card">
          <strong>${escapeHtml(elements.hero.floatingCardTitle)}</strong>
          <p>${escapeHtml(elements.hero.floatingCardBody)}</p>
        </div>
      </div>
    </div>
  </section>
  <section class="hm-section" id="features">
    <div class="hm-shell">
      <div class="hm-section-head">
        <div>
          <span class="hm-kicker">${escapeHtml(elements.features.eyebrow)}</span>
          <h2 class="hm-h2">${escapeHtml(elements.features.title)}</h2>
        </div>
        <p class="hm-muted">${escapeHtml(elements.features.body)}</p>
      </div>
      <div class="hm-grid hm-grid-3">
        ${featureCards}
      </div>
    </div>
  </section>
  <section class="hm-section" id="templates">
    <div class="hm-shell hm-showcase">
      <div>${gallery}</div>
      <aside class="hm-offer">
        <span class="hm-kicker">${escapeHtml(elements.showcase.eyebrow)}</span>
        <h2 class="hm-h2">${escapeHtml(elements.showcase.title)}</h2>
        <p class="hm-muted">${escapeHtml(elements.showcase.body)}</p>
        <div class="hm-grid" style="margin-top:24px">
          ${metrics}
        </div>
      </aside>
    </div>
  </section>
  <section class="hm-section" id="pricing">
    <div class="hm-shell">
      <div class="hm-grid hm-grid-3">
        ${plans}
      </div>
    </div>
  </section>
  <section class="hm-section">
    <div class="hm-shell hm-grid hm-grid-3">
      ${testimonials}
    </div>
  </section>
  <section class="hm-cta" id="contact">
    <div class="hm-shell">
      <h2 class="hm-h2">${escapeHtml(elements.cta.title)}</h2>
      <p class="hm-lead">${escapeHtml(elements.cta.body)}</p>
      <div class="hm-actions"><a class="hm-button hm-secondary" href="${escapeAttribute(elements.cta.action.href)}">${escapeHtml(elements.cta.action.label)}</a></div>
    </div>
  </section>
  <footer class="hm-footer">
    <div class="hm-shell hm-footer-grid">
      <div><div class="hm-footer-brand">${escapeHtml(config.brandName)}</div><p>${escapeHtml(elements.footer.brandSummary)}</p></div>
      ${footerColumns}
    </div>
    <div class="hm-shell hm-attribution">${includeAttribution ? `Reference: ${escapeHtml(seed.sourceName)}. Original Husmerk implementation; no copied source code or demo assets. ${escapeHtml(seed.licenseLabel)}.` : "Original Husmerk implementation."}</div>
  </footer>
</main>`;
}

function TemplatePreview({ seed, config: configOverride, className, style }: HusmerkTemplateComponentProps & { seed: TemplateVariantSeed }) {
  const config = mergeTemplateConfig(configOverride);
  const elements = getElements(seed, config);
  const cssVars = {
    "--hm-primary": config.primaryColor,
    "--hm-secondary": config.secondaryColor,
    "--hm-accent": config.accentColor,
    "--hm-canvas": config.canvasColor,
    "--hm-surface": config.surfaceColor,
    "--hm-text": config.textColor,
    "--hm-muted": config.mutedTextColor,
    "--hm-header": config.headerColor,
    "--hm-footer": config.footerColor,
    "--hm-heading": config.headingFont,
    "--hm-body": config.bodyFont,
    "--hm-radius": config.radius,
    "--hm-width": config.contentWidth,
    ...style
  } as CSSProperties;

  return (
    <main
      className={`hm-template-${seed.slug} min-h-screen bg-[var(--hm-canvas)] text-[var(--hm-text)] ${className || ""}`}
      style={cssVars}
      data-husmerk-template={seed.slug}
    >
      <header className="sticky top-0 z-20 border-b border-slate-900/10 bg-[var(--hm-header)]/90 backdrop-blur-xl">
        <div className="mx-auto flex min-h-[76px] w-[min(var(--hm-width),calc(100%-40px))] items-center justify-between gap-6">
          <a className="flex items-center gap-3 font-black text-[var(--hm-secondary)] no-underline" href={config.brandUrl}>
          <span className="h-10 w-10 rounded-xl bg-gradient-to-br from-[var(--hm-primary)] to-[var(--hm-accent)]" />
            {elements.header.logoLabel}
          </a>
          <nav className="hidden items-center gap-6 lg:flex">
            {elements.header.nav.map((item) => (
              <a key={`${item.label}-${item.href}`} className="text-sm font-bold text-slate-600 no-underline" href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <a className="rounded-full bg-[var(--hm-primary)] px-5 py-3 text-sm font-black text-white no-underline" href={elements.header.action.href}>
            {elements.header.action.label}
          </a>
        </div>
      </header>
      <section className="mx-auto grid w-[min(var(--hm-width),calc(100%-40px))] gap-12 py-20 lg:grid-cols-[1.02fr_.98fr] lg:items-center">
        <div>
          <span className="inline-flex rounded-full border border-blue-500/20 bg-blue-50 px-4 py-2 text-xs font-black uppercase tracking-[.14em] text-[var(--hm-primary)]">
            {elements.hero.eyebrow}
          </span>
          <h1 className="mt-5 max-w-5xl font-black leading-none text-[var(--hm-secondary)] text-[clamp(3rem,7vw,6.5rem)]">{elements.hero.headline}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--hm-muted)]">
            {elements.hero.subhead}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a className="rounded-full bg-[var(--hm-primary)] px-6 py-4 font-black text-white no-underline" href={elements.hero.primaryAction.href}>
              {elements.hero.primaryAction.label}
            </a>
            <a className="rounded-full border border-slate-900/10 bg-white px-6 py-4 font-black text-slate-950 no-underline" href={elements.hero.secondaryAction.href}>
              {elements.hero.secondaryAction.label}
            </a>
          </div>
        </div>
        <div className="overflow-hidden rounded-[calc(var(--hm-radius)+24px)] bg-white shadow-2xl">
          <img className="h-[430px] w-full object-cover" src={elements.hero.image.src} alt={elements.hero.image.alt} />
        </div>
      </section>
    </main>
  );
}

export function createTemplateVariant(seed: TemplateVariantSeed): HusmerkTemplateDefinition {
  const defaultConfig = mergeTemplateConfig({
    primaryColor: seed.palette.primary,
    secondaryColor: seed.palette.secondary,
    accentColor: seed.palette.accent,
    canvasColor: seed.palette.canvas,
    surfaceColor: seed.palette.surface,
    footerColor: seed.palette.footer,
    heroImage: seed.image
  });

  const Component = (props: HusmerkTemplateComponentProps) => <TemplatePreview {...props} seed={seed} />;
  const safePath = getSafePath(seed);

  return {
    id: seed.id,
    slug: seed.slug,
    name: seed.name,
    category: seed.category,
    tone: seed.tone,
    layout: seed.layout,
    version: "1.0.0",
    author: "Husmerk",
    sourceKey: seed.sourceKey,
    sourceName: seed.sourceName,
    sourceUrl: seed.sourceUrl,
    licenseLabel: seed.licenseLabel,
    safePath,
    attribution: `Reference: ${seed.sourceName}. Original Husmerk implementation; no copied source code or demo assets.`,
    originalWorkPolicy:
      safePath.codePolicy,
    tags: [seed.category, seed.tone, seed.layout, seed.industry.toLowerCase(), "husmerk", "tsx", "grapesjs"],
    thumbnail: seed.image,
    defaultConfig,
    editableFields: TEMPLATE_CONFIG_FIELDS,
    configSchema: {
      version: 1,
      fields: TEMPLATE_CONFIG_FIELDS
    },
    Component,
    render(options?: TemplateRenderOptions) {
      const config = mergeTemplateConfig({ ...defaultConfig, ...(options?.config || {}) });
      return {
        html: buildHtml(seed, config, options?.includeAttribution ?? true),
        css: buildCss(seed, config),
        js: "",
        builder_data: {
          schema: "husmerk-template-manager/v1",
          template_slug: seed.slug,
          source_key: seed.sourceKey,
          source_use: safePath.sourceUse,
          safe_path: safePath,
          editable_config: config,
          editable_elements: getElements(seed, config),
          sections: ["header", "hero", "features", "showcase", "pricing", "testimonials", "cta", "footer"]
        },
        metadata: {
          slug: seed.slug,
          category: seed.category,
          sourceKey: seed.sourceKey,
          sourceUrl: seed.sourceUrl,
          licenseLabel: seed.licenseLabel,
          safePath
        }
      };
    }
  };
}
