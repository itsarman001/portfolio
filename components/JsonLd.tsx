import { about } from "@/data/about";
import { SITE_URL } from "@/data/site";

export function JsonLd() {
  const sameAs = [
    about.social.github,
    about.social.linkedin,
    about.social.twitter,
  ].filter(Boolean);

  const [locality, country] = about.location.split(",").map((s) => s.trim());

  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: about.name,
    url: SITE_URL,
    jobTitle: about.role,
    address: {
      "@type": "PostalAddress",
      addressLocality: locality,
      addressCountry: country,
    },
    sameAs,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
