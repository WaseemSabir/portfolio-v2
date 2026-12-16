import profile from "@/content/profile.json";
import { ArrowUpRight } from "lucide-react";

export default function About() {
  return (
    <>
      <section id="contributions">
        <h2>Open source &amp; research</h2>
        <a className="row" href="https://github.com/sinaptik-ai/pandas-ai/pull/126">
          <h3>PandasAI</h3>
          <p>Added support for Google’s PaLM language model.</p>
          <ArrowUpRight />
        </a>
        <a className="row" href="https://github.com/ng-select/ng-select/pull/2245">
          <h3>ng-select</h3>
          <p>Made the clear button accessible by keyboard.</p>
          <ArrowUpRight />
        </a>
        <a className="row" href="https://link.springer.com/chapter/10.1007/978-3-031-51482-1_12">
          <h3>ESORICS 2023</h3>
          <p>
            Co-authored a paper on software debloating and helped build DebloatBench to test what
            still works after code is removed.
          </p>
          <ArrowUpRight />
        </a>
      </section>
      <section id="about" className="about">
        <h2>About me</h2>
        <div>
          {profile.about.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <p>
            I earned my BS in Computer Science at LUMS in 2022. A year earlier, my team took first
            place among 75 teams at the IEEE &amp; Stacks Hack4Impact hackathon.
          </p>
        </div>
      </section>
    </>
  );
}
