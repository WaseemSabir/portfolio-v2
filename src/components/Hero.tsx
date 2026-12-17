import Image from "next/image";
import { ArrowUpRight, FileText, MapPin } from "lucide-react";
import portrait from "../../public/WaseemSabir.jpeg";
import profile from "@/content/profile.json";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="name">
      <div className="intro">
        <p className="eyebrow">{profile.title}</p>
        <h1 id="name">
          {profile.name}
          <span>.</span>
        </h1>
        <p className="lede">
          I’m a senior software engineer at <strong>Tajir (YC W20)</strong>, where I lead a team
          building the systems behind ordering, fulfillment, and delivery. I work across the stack,
          with a particular focus on backend systems and applied AI.
        </p>
        <div className="actions">
          <a className="primary" href={profile.resumePath}>
            <FileText />
            View résumé
          </a>
          <a href={profile.github}>
            GitHub <ArrowUpRight />
          </a>
          <a href={profile.linkedin}>
            LinkedIn <ArrowUpRight />
          </a>
        </div>
      </div>
      <figure className="portrait">
        <Image src={portrait} alt={profile.name} sizes="(max-width: 760px) 112px, 320px" preload />
        <figcaption>
          <MapPin />
          {profile.location}
        </figcaption>
      </figure>
    </section>
  );
}
