import fs from "node:fs";
import path from "node:path";

export type NavigationItem = {
  label: string;
  href: string;
  external?: boolean;
};

export type ActionLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type PageSection = {
  title: string;
  description: string;
};

export type SiteContent = {
  navigation: NavigationItem[];
  home: {
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
  };
  about: {
    title: string;
    body: string;
  };
  greenWork: {
    title: string;
    body: string;
    sections: PageSection[];
  };
  advantage: {
    title: string;
    body: string;
    assistTitle: string;
    assistBody: string;
    experience: string;
    assistItems: string[];
  };
  contact: {
    title: string;
    telephone: string;
    address: string;
    email: string;
    formTitle: string;
    formFields: string[];
    projectNatureOptions: string[];
    qualityOptions: string[];
    projectStageOptions: string[];
    primaryCta: string;
  };
  footer: {
    copyright: string;
  };
};

export const featuredProjects = [
  {
    imageSrc: "/images/p1.webp",
    imageAlt: "residential project",
    label: "residential project",
  },
  {
    imageSrc: "/images/k1.webp",
    imageAlt: "kitchen project",
    label: "kitchen project",
  },
  {
    imageSrc: "/images/c1.webp",
    imageAlt: "commercial project",
    label: "commercial project",
  },
] as const;

const SOURCE_PATH = path.join(process.cwd(), "sourcematerial.txt");

function loadSource() {
  const raw = fs.readFileSync(SOURCE_PATH, "utf8");
  return raw.replace(/\s+/g, " ").trim();
}

function sliceBetween(source: string, start: string, end?: string) {
  const startIndex = source.indexOf(start);

  if (startIndex === -1) {
    throw new Error(`Missing start token: ${start}`);
  }

  const from = startIndex + start.length;
  const endIndex = end ? source.indexOf(end, from) : source.length;

  if (end && endIndex === -1) {
    throw new Error(`Missing end token: ${end}`);
  }

  return source.slice(from, endIndex).trim();
}

function ensureIncludes(source: string, value: string) {
  if (!source.includes(value)) {
    throw new Error(`Missing expected content: ${value}`);
  }

  return value;
}

function splitSentences(value: string) {
  return value
    .split(/(?<=\.)\s+(?=[A-Z0-9])/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function getSiteContent(): SiteContent {
  const source = loadSource();
  const homeBlock = sliceBetween(source, "Page: Home", "Page: About");
  const aboutBlock = sliceBetween(source, "Page: About", "Page: Green Work");
  const greenWorkBlock = sliceBetween(
    source,
    "Page: Green Work",
    "Page: Competitive Advantage",
  );
  const advantageBlock = sliceBetween(
    source,
    "Page: Competitive Advantage",
    "Page: Contact",
  );
  const contactBlock = sliceBetween(source, "Page: Contact", "Footer");

  const kitchenBlock = sliceBetween(
    greenWorkBlock,
    "Remodeling a Kitchen Title:",
    "Remodeling a Bathroom Title:",
  );
  const bathroomBlock = sliceBetween(
    greenWorkBlock,
    "Remodeling a Bathroom Title:",
    "Adding On Title:",
  );
  const additionsBlock = sliceBetween(
    greenWorkBlock,
    "Adding On Title:",
    undefined,
  );
  const advantageAssistBlock = sliceBetween(
    advantageBlock,
    "How We Assist You Title:",
    "13 YEARS OF EXPERIENCE.",
  );
  const advantageAssistBody = sliceBetween(
    advantageAssistBlock,
    "Description:",
    undefined,
  );

  return {
    navigation: [
      { label: ensureIncludes(source, "Home"), href: "/" },
      { label: ensureIncludes(source, "About"), href: "/about" },
      { label: ensureIncludes(source, "Green Work"), href: "/green-work" },
      {
        label: ensureIncludes(source, "Competitive Advantage"),
        href: "/advantage",
      },
      {
        label: ensureIncludes(source, "Cabinets"),
        href: "https://www.tocajconcepts.com/",
        external: true,
      },
      { label: ensureIncludes(source, "Contact"), href: "/contact" },
    ],
    home: {
      headline: sliceBetween(homeBlock, "Hero Headline:", "Subheadline:"),
      subheadline: sliceBetween(homeBlock, "Subheadline:", "Primary CTA:"),
      primaryCta: sliceBetween(homeBlock, "Primary CTA:", "Secondary CTA:"),
      secondaryCta: sliceBetween(homeBlock, "Secondary CTA:", undefined),
    },
    about: {
      title: sliceBetween(aboutBlock, "", "Diesel Contracting of NY"),
      body: sliceBetween(aboutBlock, "Diesel Contracting of NY", undefined),
    },
    greenWork: {
      title: sliceBetween(greenWorkBlock, "", "At Diesel Contracting of NY"),
      body: sliceBetween(
        greenWorkBlock,
        "At Diesel Contracting of NY",
        "Remodeling a Kitchen Title:",
      ),
      sections: [
        {
          title: sliceBetween(
            kitchenBlock,
            "",
            "Description:",
          ),
          description: sliceBetween(
            kitchenBlock,
            "Description:",
            undefined,
          ),
        },
        {
          title: sliceBetween(
            bathroomBlock,
            "",
            "Description:",
          ),
          description: sliceBetween(bathroomBlock, "Description:", undefined),
        },
        {
          title: sliceBetween(additionsBlock, "", "Description:"),
          description: sliceBetween(
            additionsBlock,
            "Description:",
            undefined,
          ),
        },
      ],
    },
    advantage: {
      title: sliceBetween(advantageBlock, "", "The renovation process"),
      body: sliceBetween(
        advantageBlock,
        "The renovation process",
        "How We Assist You",
      ),
      assistTitle: sliceBetween(advantageAssistBlock, "", "Description:"),
      assistBody: advantageAssistBody,
      experience: "13 YEARS OF EXPERIENCE.",
      assistItems: splitSentences(advantageAssistBody),
    },
    contact: {
      title: sliceBetween(contactBlock, "", "Telephone:"),
      telephone: sliceBetween(contactBlock, "Telephone:", "Address:"),
      address: sliceBetween(contactBlock, "Address:", "Email:"),
      email: sliceBetween(contactBlock, "Email:", "Request a Quote"),
      formTitle: ensureIncludes(source, "Request a Quote"),
      formFields: [
        ensureIncludes(source, "Name"),
        ensureIncludes(source, "E-mail"),
        ensureIncludes(source, "Telephone"),
        ensureIncludes(source, "Project Location"),
        ensureIncludes(
          source,
          "Please write a description of your project (include approximate sizes)",
        ),
        ensureIncludes(source, "Nature of Project"),
        ensureIncludes(source, "Expected level of quality?"),
        ensureIncludes(source, "What is your budget"),
        ensureIncludes(source, "At what point are you with your project?"),
      ],
      projectNatureOptions: [
        ensureIncludes(source, "Bathroom"),
        ensureIncludes(source, "Kitchen"),
        ensureIncludes(source, "Whole Apartment"),
        ensureIncludes(source, "Other"),
      ],
      qualityOptions: [
        ensureIncludes(source, "Excellent"),
        ensureIncludes(source, "Best"),
        ensureIncludes(source, "Good"),
        ensureIncludes(source, "Average"),
      ],
      projectStageOptions: [
        ensureIncludes(source, "Researching and shopping for prices"),
        ensureIncludes(source, "Planning and budgeting"),
        ensureIncludes(source, "Ready to hire"),
      ],
      primaryCta: sliceBetween(contactBlock, "Primary CTA:", undefined),
    },
    footer: {
      copyright: sliceBetween(
        source,
        "Footer",
        "Navigation Links + Contact Info",
      ),
    },
  };
}

export function getContactActions(content: SiteContent): ActionLink[] {
  return [
    {
      label: content.home.primaryCta,
      href: "/contact",
    },
    {
      label: content.home.secondaryCta,
      href: `tel:${content.contact.telephone.replace(/[^\d]/g, "")}`,
    },
  ];
}
