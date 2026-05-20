import { createTemplateVariant } from "../../core/factory";
import type { HusmerkTemplateDefinition, TemplateEditableElements, TemplateSafePathMetadata } from "../../core/types";

const elements: TemplateEditableElements = {
  "header": {
    "logoLabel": "Husmerk",
    "nav": [
      {
        "label": "Templates",
        "href": "#templates"
      },
      {
        "label": "Features",
        "href": "#features"
      },
      {
        "label": "Pricing",
        "href": "#pricing"
      },
      {
        "label": "Contact",
        "href": "#contact"
      }
    ],
    "action": {
      "label": "Start building",
      "href": "https://web-builder.husmerk.com/"
    }
  },
  "hero": {
    "eyebrow": "Finance and banking",
    "headline": "Husmerk Finance Playful Centered Hero 418",
    "subhead": "A professional finance layout for banking, fintech, advisory, and payment products. Built for Husmerk so colors, images, fonts, links, and sections can be changed from the editor.",
    "primaryAction": {
      "label": "Use this template",
      "href": "https://web-builder.husmerk.com/"
    },
    "secondaryAction": {
      "label": "Explore sections",
      "href": "#features"
    },
    "image": {
      "src": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1600&q=80",
      "alt": "Finance website preview for Husmerk"
    },
    "floatingCardTitle": "Finance launch kit",
    "floatingCardBody": "Security proof, product tiers, app features, and consultation CTA."
  },
  "features": {
    "eyebrow": "Finance",
    "title": "Make financial services feel clear, secure, and modern",
    "body": "Trust architecture for a professional Husmerk-branded page that can be adjusted element by element.",
    "cards": [
      {
        "title": "Brand controls",
        "body": "Edit logo text, brand URL, primary color, header color, footer color, font stack, and radius."
      },
      {
        "title": "Content controls",
        "body": "Change hero headline, CTA buttons, cards, pricing, testimonials, contact details, and navigation links."
      },
      {
        "title": "Media controls",
        "body": "Replace hero and gallery images without touching layout code or breaking the canvas."
      }
    ]
  },
  "showcase": {
    "eyebrow": "Editable showcase",
    "title": "Finance visual system",
    "body": "This playful centered-hero template keeps every important element named and configurable.",
    "images": [
      {
        "src": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1600&q=80",
        "alt": "Finance editable showcase image 1"
      },
      {
        "src": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1600&q=80",
        "alt": "Finance editable showcase image 2"
      },
      {
        "src": "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1600&q=80",
        "alt": "Finance editable showcase image 3"
      }
    ],
    "metrics": [
      {
        "value": "8",
        "label": "Named sections"
      },
      {
        "value": "40+",
        "label": "Editable fields"
      }
    ]
  },
  "pricing": {
    "plans": [
      {
        "name": "Starter",
        "price": "$49",
        "description": "Good for a fast branded page launch.",
        "actionLabel": "Choose Starter"
      },
      {
        "name": "Growth",
        "price": "$149",
        "description": "Best for full-page campaigns with stronger proof and conversion sections.",
        "actionLabel": "Choose Growth"
      },
      {
        "name": "Scale",
        "price": "$399",
        "description": "Use for premium launches, agencies, and advanced service pages.",
        "actionLabel": "Choose Scale"
      }
    ]
  },
  "testimonials": [
    {
      "quote": "We changed the brand, sections, images, and CTA flow without rebuilding the page.",
      "author": "Husmerk Customer",
      "role": "Marketing team"
    },
    {
      "quote": "The template started polished and still gave us control over every important element.",
      "author": "Agency Partner",
      "role": "Design studio"
    },
    {
      "quote": "It felt like our own brand from the first pass, not a copied third-party theme.",
      "author": "Founder",
      "role": "Business owner"
    }
  ],
  "cta": {
    "title": "Customize this finance template for your own brand",
    "body": "Change copy, links, colors, media, pricing, testimonials, header, footer, and contact details inside Husmerk.",
    "action": {
      "label": "Open Husmerk Builder",
      "href": "https://web-builder.husmerk.com/"
    }
  },
  "footer": {
    "brandSummary": "Professional websites, built visually with Husmerk.",
    "columns": [
      {
        "title": "Template",
        "links": [
          {
            "label": "Features",
            "href": "#features"
          },
          {
            "label": "Showcase",
            "href": "#templates"
          },
          {
            "label": "Pricing",
            "href": "#pricing"
          }
        ]
      },
      {
        "title": "Brand",
        "links": [
          {
            "label": "Husmerk",
            "href": "https://web-builder.husmerk.com/"
          },
          {
            "label": "Customize",
            "href": "#contact"
          },
          {
            "label": "Publish",
            "href": "https://web-builder.husmerk.com/"
          }
        ]
      },
      {
        "title": "Contact",
        "links": [
          {
            "label": "support@husmerk.com",
            "href": "mailto:support@husmerk.com"
          },
          {
            "label": "Website",
            "href": "https://web-builder.husmerk.com/"
          }
        ]
      }
    ]
  }
};

const safePath: TemplateSafePathMetadata = {
  sourceUse: "reference-only",
  codePolicy: "Original Husmerk TSX/render code. Do not copy source repository markup, scripts, or components.",
  assetPolicy: "Use Husmerk-owned, user-uploaded, generated, or properly licensed replacement media only.",
  stylePolicy: "Use source repositories only for category research. Rebuild spacing, layout, typography, animation, and visual treatment in Husmerk style."
};

const template: HusmerkTemplateDefinition = createTemplateVariant({
  "id": "husmerk-react-banking-website-finance-playful-031",
  "slug": "react-banking-website-finance-playful-031",
  "name": "Husmerk Finance Playful Centered Hero 418",
  "category": "finance",
  "tone": "playful",
  "layout": "centered-hero",
  "sourceKey": "react-banking-website",
  "sourceName": "React Banking Website",
  "sourceUrl": "https://github.com/AnselDany1/react-banking-website",
  "licenseLabel": "Reference-only source; do not ship copied code or demo assets.",
  "index": 418,
  "palette": {
    "primary": "#0f766e",
    "secondary": "#10201d",
    "accent": "#f59e0b",
    "canvas": "#f6fbf9",
    "surface": "#ffffff",
    "footer": "#10201d"
  },
  "image": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1600&q=80",
  "industry": "Finance",
  elements,
  safePath
});

export default template;
