import { ArrowUp, ArrowUpRight } from "lucide-react";
import profile from "@/content/profile.json";

export default function Footer() {
  return (
    <footer id="contact">
      <div className="wrap">
        <h2>Get in touch</h2>
        <a className="email" href={"mailto:" + profile.email}>
          {profile.email}
          <ArrowUpRight />
        </a>
        <div className="footer-links">
          <a href={profile.github}>GitHub</a>
          <a href={profile.linkedin}>LinkedIn</a>
          <a href={profile.resumePath}>Résumé</a>
          <a href="#top">
            Back to top <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
