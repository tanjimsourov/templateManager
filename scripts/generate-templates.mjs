import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const templatesRoot = path.join(root, "src", "templates");

const sources = [
  {
    key: "toidicode-template",
    name: "Toidicode Template Collection",
    url: "https://github.com/toidicode/template",
    focus: ["business", "portfolio", "landing"]
  },
  {
    key: "learning-zone-website-templates",
    name: "Learning Zone Website Templates",
    url: "https://github.com/learning-zone/website-templates",
    focus: ["business", "education", "landing"]
  },
  {
    key: "nextmerce-ecommerce-template",
    name: "NextMerce E-commerce Template",
    url: "https://github.com/NextMerce/nextjs-ecommerce-template",
    focus: ["ecommerce", "fashion", "landing"]
  },
  {
    key: "themefisher-medic-bootstrap",
    name: "Themefisher Medic Bootstrap",
    url: "https://github.com/themefisher/medic-bootstrap",
    focus: ["medical", "business", "landing"]
  },
  {
    key: "travel-agency-template",
    name: "Travel Agency Website Template",
    url: "https://github.com/NebeyouMusie/Travel-Agency-Website-Template",
    focus: ["travel", "landing", "business"]
  },
  {
    key: "themefisher-restaurant-hugo",
    name: "Themefisher Restaurant Hugo",
    url: "https://github.com/themefisher/restaurant-hugo",
    focus: ["restaurant", "landing", "business"]
  },
  {
    key: "complete-real-estate-web-application",
    name: "Complete Real Estate Web Application",
    url: "https://github.com/Umar-444/Complete-Real-Estate-Web-Application",
    focus: ["real-estate", "business", "landing"]
  },
  {
    key: "fashion-ecommerce-react",
    name: "Fashion E-commerce Shop in React",
    url: "https://github.com/Kuzma02/Fashion-eCommerce-Shop-in-React",
    focus: ["fashion", "ecommerce", "landing"]
  },
  {
    key: "axom-car-dealership",
    name: "Axom Car Dealership Website",
    url: "https://github.com/MDJAmin/axom-car-dealership-website-html-css-js",
    focus: ["automotive", "business", "landing"]
  },
  {
    key: "react-banking-website",
    name: "React Banking Website",
    url: "https://github.com/AnselDany1/react-banking-website",
    focus: ["finance", "saas", "landing"]
  },
  {
    key: "awesome-landing-pages",
    name: "Awesome Landing Pages",
    url: "https://github.com/PaulleDemon/awesome-landing-pages",
    focus: ["landing", "saas", "business"]
  },
  {
    key: "si-educational-nextjs-free",
    name: "SI Educational Next.js Free",
    url: "https://github.com/learning-zone/si-educational-nextjs-free",
    focus: ["education", "business", "landing"]
  }
];

const tones = ["premium", "minimal", "bold", "editorial", "technical", "playful"];
const layouts = ["split-hero", "centered-hero", "media-led", "dashboard", "catalog", "story", "conversion"];
const palettes = [
  { primary: "#2563eb", secondary: "#0f172a", accent: "#14b8a6", canvas: "#f8fafc", surface: "#ffffff", footer: "#0f172a" },
  { primary: "#0f766e", secondary: "#10201d", accent: "#f59e0b", canvas: "#f6fbf9", surface: "#ffffff", footer: "#10201d" },
  { primary: "#be123c", secondary: "#18181b", accent: "#f97316", canvas: "#fff7f8", surface: "#ffffff", footer: "#18181b" },
  { primary: "#7c3aed", secondary: "#17112a", accent: "#06b6d4", canvas: "#fbf8ff", surface: "#ffffff", footer: "#17112a" },
  { primary: "#ca8a04", secondary: "#1c1917", accent: "#16a34a", canvas: "#fffdf5", surface: "#ffffff", footer: "#1c1917" },
  { primary: "#0284c7", secondary: "#082f49", accent: "#22c55e", canvas: "#f0f9ff", surface: "#ffffff", footer: "#082f49" },
  { primary: "#db2777", secondary: "#1f1020", accent: "#8b5cf6", canvas: "#fff5fb", surface: "#ffffff", footer: "#1f1020" },
  { primary: "#ea580c", secondary: "#111827", accent: "#0ea5e9", canvas: "#fff8f2", surface: "#ffffff", footer: "#111827" }
];

const images = {
  business: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80",
  landing: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1600&q=80",
  saas: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1600&q=80",
  portfolio: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=1600&q=80",
  ecommerce: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1600&q=80",
  fashion: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1600&q=80",
  medical: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1600&q=80",
  travel: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80",
  restaurant: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80",
  "real-estate": "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80",
  automotive: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
  finance: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1600&q=80",
  education: "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=1600&q=80"
};

const industryNames = {
  business: "Business",
  landing: "Landing",
  saas: "SaaS",
  portfolio: "Portfolio",
  ecommerce: "Commerce",
  fashion: "Fashion",
  medical: "Healthcare",
  travel: "Travel",
  restaurant: "Restaurant",
  "real-estate": "Real Estate",
  automotive: "Automotive",
  finance: "Finance",
  education: "Education"
};

const categoryCopy = {
  business: {
    eyebrow: "Business growth system",
    headline: "Build a sharper digital presence for serious teams",
    subhead: "A polished, editable website foundation for agencies, service companies, and modern operators.",
    feature: "Operational clarity",
    offer: "Strategy, content, conversion sections, and a complete contact flow."
  },
  landing: {
    eyebrow: "Launch-ready landing page",
    headline: "Turn attention into qualified action",
    subhead: "A focused conversion page with proof, benefits, pricing, and strong calls to action.",
    feature: "Conversion flow",
    offer: "Hero, benefits, social proof, CTA, and FAQ sections."
  },
  saas: {
    eyebrow: "SaaS growth engine",
    headline: "Present your product with clarity, proof, and momentum",
    subhead: "Showcase features, dashboards, integrations, and pricing in a clean software narrative.",
    feature: "Product adoption",
    offer: "Feature grid, platform metrics, pricing cards, and onboarding CTA."
  },
  portfolio: {
    eyebrow: "Creative portfolio",
    headline: "Show the work with a premium editorial rhythm",
    subhead: "A refined portfolio structure for studios, freelancers, creators, and consultants.",
    feature: "Case study system",
    offer: "Case studies, services, testimonials, and high-impact visuals."
  },
  ecommerce: {
    eyebrow: "Commerce storefront",
    headline: "Merchandise products with a clean conversion path",
    subhead: "A store-ready layout for collections, featured products, promotions, and trust signals.",
    feature: "Shopping journey",
    offer: "Product highlights, collection blocks, offer banners, and checkout CTAs."
  },
  fashion: {
    eyebrow: "Fashion retail experience",
    headline: "Create a storefront that feels curated, modern, and shoppable",
    subhead: "Editorial commerce sections for drops, lookbooks, collections, and style-led brands.",
    feature: "Collection launch",
    offer: "Lookbook hero, collection grid, social proof, and limited-drop CTA."
  },
  medical: {
    eyebrow: "Healthcare website",
    headline: "Help patients find care with confidence",
    subhead: "A calm, trustworthy template for clinics, specialists, wellness teams, and health services.",
    feature: "Patient trust",
    offer: "Services, doctors, appointments, insurance notes, and contact details."
  },
  travel: {
    eyebrow: "Travel agency",
    headline: "Sell memorable trips with vivid, editable storytelling",
    subhead: "Destination-led sections for packages, tours, experiences, and booking inquiries.",
    feature: "Booking path",
    offer: "Trip packages, itinerary highlights, reviews, and inquiry CTAs."
  },
  restaurant: {
    eyebrow: "Restaurant and hospitality",
    headline: "Present the menu, atmosphere, and reservation path beautifully",
    subhead: "A polished food and venue template with menu sections, chef notes, and booking links.",
    feature: "Reservation flow",
    offer: "Menu highlights, venue story, private events, and reservation CTA."
  },
  "real-estate": {
    eyebrow: "Real estate agency",
    headline: "Market properties with confidence and local expertise",
    subhead: "Listing-led sections for agents, brokerages, developments, and property campaigns.",
    feature: "Listing engine",
    offer: "Search prompts, featured listings, agent proof, and valuation CTA."
  },
  automotive: {
    eyebrow: "Automotive dealership",
    headline: "Move inventory with a premium dealership experience",
    subhead: "Vehicle showcase sections for new arrivals, financing, service, and test drives.",
    feature: "Inventory system",
    offer: "Inventory cards, finance highlights, service CTA, and appointment flow."
  },
  finance: {
    eyebrow: "Finance and banking",
    headline: "Make financial services feel clear, secure, and modern",
    subhead: "A professional finance layout for banking, fintech, advisory, and payment products.",
    feature: "Trust architecture",
    offer: "Security proof, product tiers, app features, and consultation CTA."
  },
  education: {
    eyebrow: "Education platform",
    headline: "Help learners understand the path from interest to enrollment",
    subhead: "A course and institution template for programs, outcomes, instructors, and admissions.",
    feature: "Enrollment journey",
    offer: "Course tracks, faculty proof, outcomes, and enrollment CTA."
  }
};

function assertInsideWorkspace(target) {
  const resolved = path.resolve(target);
  if (!resolved.startsWith(root)) {
    throw new Error(`Refusing to write outside workspace: ${resolved}`);
  }
  return resolved;
}

function pascal(value) {
  return value
    .split(/[^a-z0-9]+/i)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

function writeFileSafe(filePath, content) {
  const resolved = assertInsideWorkspace(filePath);
  fs.mkdirSync(path.dirname(resolved), { recursive: true });
  fs.writeFileSync(resolved, content, "utf8");
}

function templateName(category, tone, layout, index) {
  const categoryLabel = industryNames[category] || pascal(category);
  const toneLabel = tone.charAt(0).toUpperCase() + tone.slice(1);
  const layoutLabel = layout
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
  return `Husmerk ${categoryLabel} ${toneLabel} ${layoutLabel} ${String(index).padStart(3, "0")}`;
}

function buildTemplateFile(seed) {
  const elements = buildElements(seed);
  return `import { createTemplateVariant } from "../../core/factory";
import type { HusmerkTemplateDefinition, TemplateEditableElements, TemplateSafePathMetadata } from "../../core/types";

const elements: TemplateEditableElements = ${JSON.stringify(elements, null, 2)};

const safePath: TemplateSafePathMetadata = {
  sourceUse: "reference-only",
  codePolicy: "Original Husmerk TSX/render code. Do not copy source repository markup, scripts, or components.",
  assetPolicy: "Use Husmerk-owned, user-uploaded, generated, or properly licensed replacement media only.",
  stylePolicy: "Use source repositories only for category research. Rebuild spacing, layout, typography, animation, and visual treatment in Husmerk style."
};

const template: HusmerkTemplateDefinition = createTemplateVariant({
${Object.entries(seed)
  .map(([key, value]) => `  ${JSON.stringify(key)}: ${JSON.stringify(value, null, 2).replace(/\n/g, "\n  ")}`)
  .join(",\n")},
  elements,
  safePath
});

export default template;
`;
}

function buildElements(seed) {
  const copy = categoryCopy[seed.category] || categoryCopy.business;
  const galleryImages = [
    seed.image,
    images[seed.category] || images.business,
    images.landing
  ];
  return {
    header: {
      logoLabel: "Husmerk",
      nav: [
        { label: "Templates", href: "#templates" },
        { label: "Features", href: "#features" },
        { label: "Pricing", href: "#pricing" },
        { label: "Contact", href: "#contact" }
      ],
      action: { label: "Start building", href: "https://web-builder.husmerk.com/" }
    },
    hero: {
      eyebrow: copy.eyebrow,
      headline: seed.name,
      subhead: `${copy.subhead} Built for Husmerk so colors, images, fonts, links, and sections can be changed from the editor.`,
      primaryAction: { label: "Use this template", href: "https://web-builder.husmerk.com/" },
      secondaryAction: { label: "Explore sections", href: "#features" },
      image: { src: seed.image, alt: `${seed.industry} website preview for Husmerk` },
      floatingCardTitle: `${seed.industry} launch kit`,
      floatingCardBody: copy.offer
    },
    features: {
      eyebrow: seed.industry,
      title: copy.headline,
      body: `${copy.feature} for a professional Husmerk-branded page that can be adjusted element by element.`,
      cards: [
        {
          title: "Brand controls",
          body: "Edit logo text, brand URL, primary color, header color, footer color, font stack, and radius."
        },
        {
          title: "Content controls",
          body: "Change hero headline, CTA buttons, cards, pricing, testimonials, contact details, and navigation links."
        },
        {
          title: "Media controls",
          body: "Replace hero and gallery images without touching layout code or breaking the canvas."
        }
      ]
    },
    showcase: {
      eyebrow: "Editable showcase",
      title: `${seed.industry} visual system`,
      body: `This ${seed.tone} ${seed.layout} template keeps every important element named and configurable.`,
      images: galleryImages.map((src, index) => ({
        src,
        alt: `${seed.industry} editable showcase image ${index + 1}`
      })),
      metrics: [
        { value: "8", label: "Named sections" },
        { value: "40+", label: "Editable fields" }
      ]
    },
    pricing: {
      plans: [
        {
          name: "Starter",
          price: "$49",
          description: "Good for a fast branded page launch.",
          actionLabel: "Choose Starter"
        },
        {
          name: "Growth",
          price: "$149",
          description: "Best for full-page campaigns with stronger proof and conversion sections.",
          actionLabel: "Choose Growth"
        },
        {
          name: "Scale",
          price: "$399",
          description: "Use for premium launches, agencies, and advanced service pages.",
          actionLabel: "Choose Scale"
        }
      ]
    },
    testimonials: [
      {
        quote: "We changed the brand, sections, images, and CTA flow without rebuilding the page.",
        author: "Husmerk Customer",
        role: "Marketing team"
      },
      {
        quote: "The template started polished and still gave us control over every important element.",
        author: "Agency Partner",
        role: "Design studio"
      },
      {
        quote: "It felt like our own brand from the first pass, not a copied third-party theme.",
        author: "Founder",
        role: "Business owner"
      }
    ],
    cta: {
      title: `Customize this ${seed.industry.toLowerCase()} template for your own brand`,
      body: "Change copy, links, colors, media, pricing, testimonials, header, footer, and contact details inside Husmerk.",
      action: { label: "Open Husmerk Builder", href: "https://web-builder.husmerk.com/" }
    },
    footer: {
      brandSummary: "Professional websites, built visually with Husmerk.",
      columns: [
        {
          title: "Template",
          links: [
            { label: "Features", href: "#features" },
            { label: "Showcase", href: "#templates" },
            { label: "Pricing", href: "#pricing" }
          ]
        },
        {
          title: "Brand",
          links: [
            { label: "Husmerk", href: "https://web-builder.husmerk.com/" },
            { label: "Customize", href: "#contact" },
            { label: "Publish", href: "https://web-builder.husmerk.com/" }
          ]
        },
        {
          title: "Contact",
          links: [
            { label: "support@husmerk.com", href: "mailto:support@husmerk.com" },
            { label: "Website", href: "https://web-builder.husmerk.com/" }
          ]
        }
      ]
    }
  };
}

function resetGeneratedSourceDirs() {
  fs.mkdirSync(templatesRoot, { recursive: true });
  for (const source of sources) {
    const dir = assertInsideWorkspace(path.join(templatesRoot, source.key));
    if (fs.existsSync(dir)) {
      fs.rmSync(dir, { recursive: true, force: true });
    }
    fs.mkdirSync(dir, { recursive: true });
  }
}

resetGeneratedSourceDirs();

const imports = [];
const names = [];
const manifest = [];
let globalIndex = 0;

for (const source of sources) {
  for (let i = 1; i <= 43; i += 1) {
    globalIndex += 1;
    const category = source.focus[(i - 1) % source.focus.length];
    const tone = tones[(globalIndex + i) % tones.length];
    const layout = layouts[(globalIndex + source.key.length + i) % layouts.length];
    const palette = palettes[(globalIndex + i) % palettes.length];
    const slug = `${source.key}-${category}-${tone}-${String(i).padStart(3, "0")}`;
    const variableName = `template${String(globalIndex).padStart(3, "0")}`;
    const seed = {
      id: `husmerk-${slug}`,
      slug,
      name: templateName(category, tone, layout, globalIndex),
      category,
      tone,
      layout,
      sourceKey: source.key,
      sourceName: source.name,
      sourceUrl: source.url,
      licenseLabel: "Reference-only source; do not ship copied code or demo assets.",
      index: globalIndex,
      palette,
      image: images[category] || images.business,
      industry: industryNames[category] || "Business"
    };
    const fileName = `${slug}.tsx`;
    const relativeImport = `./${source.key}/${slug}`;
    writeFileSafe(path.join(templatesRoot, source.key, fileName), buildTemplateFile(seed));
    imports.push(`import ${variableName} from "${relativeImport}";`);
    names.push(variableName);
    manifest.push({
      slug,
      name: seed.name,
      category,
      tone,
      layout,
      sourceKey: source.key,
      sourceUrl: source.url
    });
  }
}

writeFileSafe(
  path.join(templatesRoot, "generatedRegistry.ts"),
  `${imports.join("\n")}
import type { HusmerkTemplateDefinition } from "../core/types";

export const allHusmerkTemplates: HusmerkTemplateDefinition[] = [
  ${names.join(",\n  ")}
];

export const HUSMERK_TEMPLATE_COUNT = allHusmerkTemplates.length;
`
);

writeFileSafe(path.join(templatesRoot, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);

console.log(`Generated ${manifest.length} Husmerk templates in ${path.relative(root, templatesRoot)}.`);
