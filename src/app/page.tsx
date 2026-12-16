import Hero from "@/components/Hero";
import Work from "@/components/Work";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Writing from "@/components/Writing";
import { pageMetadata } from "@/lib/metadata";
import profile from "@/content/profile.json";
import seo from "@/content/seo.json";
import { getAllPosts } from "@/lib/writing";

export const metadata = pageMetadata(
  profile.name + " — " + profile.title,
  profile.description,
  "/",
);

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  url: seo.siteUrl,
  email: profile.email,
  sameAs: [profile.github, profile.linkedin],
  worksFor: { "@type": "Organization", name: "Tajir" },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <Hero />
      <Work />
      <Experience />
      <Projects />
      <Writing posts={getAllPosts()} />
      <About />
    </>
  );
}
