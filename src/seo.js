export const origin = "https://www.nhcoil.com";
export const pages = {
  "/": {
    label: "Home",
    title: "Nataraj Hydrocarbons | Plastic Waste to Industrial Fuel Oil",
    description: "Nataraj Hydrocarbons turns waste plastic into industrial pyrolysis oil in West Bengal, India. Explore Super Fuel, plant technology and expansion plans.",
  },
  "/investors/": {
    label: "Investors",
    title: "Plastic Pyrolysis in India | Nataraj Hydrocarbons Investors",
    description: "Explore Nataraj Hydrocarbons’ existing plant in Moyna, continuous pyrolysis demonstration, planned expansion, market demand and risks for investors.",
    image: "moyna/reactor.jpg",
  },
  "/superfuel/": {
    label: "Super Fuel",
    title: "Industrial Pyrolysis Oil | Furnace Oil & LDO Alternative",
    description: "Compare Super Fuel with furnace oil and light diesel oil (LDO) for industrial heating. Check lab results and trial costs or request a delivered price and sample.",
    image: "moyna/tanker.jpg",
  },
  "/technology/": {
    label: "Technology",
    title: "Continuous Plastic Pyrolysis Technology | Nataraj Hydrocarbons",
    description: "See how NHC converts waste plastic into industrial oil in West Bengal. Compare batch and continuous pyrolysis, char removal and oil purification.",
    image: "moyna/reactor.jpg",
  },
  "/about/": {
    label: "About",
    title: "About Nataraj Hydrocarbons | West Bengal Pyrolysis Plant",
    description: "Meet founders Rahul Bansal and Nitish Jain and follow NHC’s growth from one batch reactor to a continuous plastic pyrolysis demo in Moyna, India.",
    image: "moyna/loading.jpg",
  },
  "/press/": {
    label: "Press",
    title: "Rigel Capital Invests in Nataraj Hydrocarbons | Press",
    description: "Read the 24 June 2025 announcement of Rigel Capital’s investment in Nataraj Hydrocarbons and its plastic waste-to-fuel technology in India.",
    image: "Social-Media-PostWebsite-Article-for-Nataraj-Hydrocarbons-Private-Limited.png",
  },
  "/contact/": {
    label: "Contact",
    title: "Fuel Oil Quotes & Investor Enquiries | Nataraj Hydrocarbons",
    description: "Contact NHC in Kolkata for industrial fuel oil prices, samples, plastic waste supply and investor enquiries. Share your location and monthly requirements.",
  },
};

export function metadata(pathname) {
  const path = pathname.replace(/\/+$/, "") + "/";
  const page = pages[path];
  if (!page) return { title: "Page Not Found | Nataraj Hydrocarbons", tags: { robots: "noindex" } };
  const { title, description, label } = page;
  const url = origin + path;
  const image = origin + "/assets/img/" + (page.image || "nhc_fuel_to_factory_hero.png");
  const company = {
    "@type": "Organization", "@id": origin + "/#company",
    name: "Nataraj Hydrocarbons", legalName: "Nataraj Hydrocarbons Private Limited",
    alternateName: "NHC", url: origin + "/", logo: origin + "/assets/img/nhc_logo_small.png",
    email: "info@nhcoil.com", telephone: ["+919831016957", "+919831022021"],
    address: { "@type": "PostalAddress", streetAddress: "7A Bentinck Street, Old Wing, 1st Floor",
      addressLocality: "Kolkata", addressRegion: "West Bengal", postalCode: "700001", addressCountry: "IN" },
  };
  const publisher = { "@id": company["@id"] };
  const site = { "@type": "WebSite", "@id": origin + "/#website", url: origin + "/", name: company.name, publisher };
  const webPage = {
    "@type": path === "/about/" ? "AboutPage" : path === "/contact/" ? "ContactPage" : "WebPage",
    "@id": url + "#page", name: title, description, url, inLanguage: "en-IN",
    isPartOf: { "@id": site["@id"] }, publisher,
  };
  const graph = [company, site, webPage];
  if (path !== "/") {
    webPage.breadcrumb = { "@id": url + "#breadcrumb" };
    graph.push({ "@type": "BreadcrumbList", ...webPage.breadcrumb, itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: origin + "/" },
      { "@type": "ListItem", position: 2, name: label, item: url },
    ] });
  }
  if (path === "/superfuel/") {
    webPage.mainEntity = { "@id": url + "#fuel" };
    graph.push({ "@type": "Product", ...webPage.mainEntity, name: "Super Fuel", alternateName: "RDF Oil",
      category: "Industrial pyrolysis oil", manufacturer: publisher, image, url,
      description: "Industrial heating fuel made from waste plastic at Moyna, West Bengal. Sold as industrial fuel oil, not certified LDO." });
  }
  if (path === "/press/") {
    graph.push({ "@type": "Article", headline: "Rigel Capital Invests in Nataraj Hydrocarbons Private Limited to Tackle Plastic Waste Through Clean Fuel Innovation",
      image, datePublished: "2025-06-24", mainEntityOfPage: { "@id": webPage["@id"] }, publisher, url });
  }
  return { title, url, structured: { "@context": "https://schema.org", "@graph": graph }, tags: {
    description, robots: "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1",
    "og:site_name": company.name, "og:title": title, "og:description": description,
    "og:url": url, "og:image": image, "og:type": path === "/press/" ? "article" : "website",
    "og:locale": "en_IN", "twitter:card": "summary_large_image",
    "twitter:title": title, "twitter:description": description, "twitter:image": image,
  }};
}

// Keep the initial HTML and client-side route transitions in sync.
export function headElements(pathname) {
  const { title, url, tags, structured } = metadata(pathname);
  const elements = [["title", {}, title]];
  if (url) elements.push(["link", { rel: "canonical", href: url }]);
  for (const [key, content] of Object.entries(tags)) {
    elements.push(["meta", { [key.startsWith("og:") ? "property" : "name"]: key, content }]);
  }
  if (structured) elements.push(["script", { type: "application/ld+json" }, JSON.stringify(structured).replaceAll("<", "\\u003c")]);
  return elements;
}

export function updateHead(pathname) {
  const nodes = headElements(pathname).map(([tag, attrs, text]) => {
    const node = document.createElement(tag);
    node.dataset.seo = "";
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    if (text) node.textContent = text;
    return node;
  });
  document.head.querySelectorAll("[data-seo]").forEach(node => node.remove());
  document.head.append(...nodes);
}
