// JSON-LD for the home page: the company, the person who leads it, and the site.
// Only facts a page shows. No questions nobody can see on the page.

export function SchemaOrgGraph() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
        "@id": "https://www.tc.agency/#organization",
        name: "Technically Creative LLC",
        legalName: "Technically Creative LLC",
        alternateName: ["TC Agency", "TC", "Tech Creative"],
        url: "https://www.tc.agency/",
        logo: {
          "@type": "ImageObject",
          url: "https://www.tc.agency/og-image.png",
          width: 1200,
          height: 630,
        },
        image: "https://www.tc.agency/og-image.png",
        description:
          "Detroit production company for corporate events, live shows and broadcasts. Technically Creative runs the whole production, from first brief to strike.",
        email: "info@tc.agency",
        telephone: "+1-313-708-9185",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Detroit",
          addressRegion: "MI",
          addressCountry: "US",
        },
        areaServed: [{ "@type": "AdministrativeArea", name: "Metro Detroit" }, "Worldwide"],
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "17:00",
        },
        sameAs: ["https://www.linkedin.com/company/technicallycreative"],
        founder: { "@id": "https://www.tc.agency/#danieljongen" },
        knowsAbout: [
          "Technical Direction",
          "Corporate Technical Direction",
          "Production Engineering",
          "Production Management",
          "Live Event Technical Direction",
          "Touring Technical Direction",
          "Broadcast Network Infrastructure",
          "Show Control Systems",
          "Event Automation Systems",
          "LED Video Wall Integration",
          "Risk Mitigation for Live Events",
          "Business Operations Automation",
          "AI Operations",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "TC Agency Services",
          itemListElement: [
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Corporate Event Production" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Technical Direction" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Production Management" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Event Networks and Show Control" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "3D Venue Scanning" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Unreal Engine for Live Events" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Custom Fabrication" } },
          ],
        },
      },
      {
        "@type": "Person",
        "@id": "https://www.tc.agency/#danieljongen",
        name: "Daniel Jongen",
        jobTitle: ["Executive Technical Producer", "Technical Director", "Production Engineer", "Production Manager"],
        description:
          "Executive Technical Producer Daniel Jongen leads high-stakes technical direction, production engineering, and production management for global brands, tours, and immersive experiences.",
        image: "https://www.tc.agency/daniel-jongen-headshot.jpg",
        url: "https://www.tc.agency/about",
        worksFor: { "@id": "https://www.tc.agency/#organization" },
        sameAs: ["https://www.linkedin.com/in/danieljongen"],
        knowsAbout: [
          "Technical Direction",
          "Production Management",
          "Production Engineering",
          "Touring Technical Direction",
          "Corporate Event Production",
          "Network Engineering for Live Events",
          "Automation Systems",
          "Broadcast Engineering",
          "LED Systems Engineering",
          "Risk Mitigation",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://www.tc.agency/#website",
        name: "TC Agency",
        url: "https://www.tc.agency",
        description:
          "Event production and technical direction from Detroit, wherever the show is.",
        publisher: { "@id": "https://www.tc.agency/#organization" },
        inLanguage: "en-US",
      },
    ],
  }

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
}
