import { getCanonicalUrl, getSiteOrigin } from "@/lib/seo";
import { contactData } from "@content/contact";
import { educationData } from "@content/education";
import { profileData } from "@content/profile";
import { siteConfig } from "@content/site.config";
import { skillsData } from "@content/skills";

export function JsonLdPerson() {
  const origin = getSiteOrigin().toString();
  const sameAs = contactData.socials
    .map((social) => social.url)
    .filter((url) => url.startsWith("http"));

  const alumniOf = educationData.items.map((edu) => ({
    "@type": "CollegeOrUniversity",
    name: edu.institution,
  }));

  const knowsAbout = Array.from(
    new Set(skillsData.groups.flatMap((group) => group.skills.map((skill) => skill.name)))
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profileData.name,
    jobTitle: profileData.headline,
    description: siteConfig.meta.description,
    url: origin,
    image: getCanonicalUrl(profileData.photo.src),
    email: contactData.email,
    homeLocation: {
      "@type": "Place",
      name: profileData.location,
    },
    ...(sameAs.length > 0 && { sameAs }),
    ...(alumniOf.length > 0 && { alumniOf }),
    ...(knowsAbout.length > 0 && { knowsAbout }),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
