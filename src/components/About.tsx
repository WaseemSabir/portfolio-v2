import profile from "@/content/profile.json";
import { ArrowUpRight } from "lucide-react";

export default function About() {
  return (
    <>
      <section id="contributions">
        <h2>Open source &amp; research</h2>
        <a
          className="row"
          href="https://link.springer.com/chapter/10.1007/978-3-031-51482-1_12"
          target="_blank"
          rel="noopener noreferrer"
        >
          <h3>ESORICS 2023</h3>
          <p>
            Co-authored a paper on software debloating and helped build DebloatBench to test what
            still works after code is removed.
          </p>
          <ArrowUpRight />
        </a>
        <a
          className="row"
          href="https://github.com/sinaptik-ai/pandas-ai/pull/126"
          target="_blank"
          rel="noopener noreferrer"
        >
          <h3>PandasAI</h3>
          <p>Added support for Google’s PaLM language model.</p>
          <ArrowUpRight />
        </a>
        <a
          className="row"
          href="https://github.com/ng-select/ng-select/pull/2245"
          target="_blank"
          rel="noopener noreferrer"
        >
          <h3>ng-select</h3>
          <p>Made the clear button accessible by keyboard.</p>
          <ArrowUpRight />
        </a>
      </section>
      <section id="about" className="about">
        <h2>About me</h2>
        <div>
          {profile.about.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </section>
    </>
  );
}
