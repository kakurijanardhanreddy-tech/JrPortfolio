
"use client";

import { LuTrophy } from "react-icons/lu";
import { ACHIEVEMENTS } from "../../../content/site";
import { Reveal } from "@components";

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 md:py-32">
      <div className="container-page">
        <h2 className="mb-10 text-4xl font-bold">
          Achievements
        </h2>

        {ACHIEVEMENTS.map((item) => (
          <Reveal key={item.title}>
            <div className="rounded-3xl border border-border bg-surface-2 p-8">

              <LuTrophy className="mb-5 size-12 text-accent-text" />

              <h3 className="text-2xl font-bold">
                {item.title}
              </h3>

              <p className="mt-2 text-muted">
                {item.issuer}
              </p>

              <div className="my-6 flex flex-wrap gap-8">
                <div>
                  <p className="text-4xl font-bold text-accent-text">
                    {item.score}
                  </p>
                  <p className="text-sm text-muted">
                    Examination Score
                  </p>
                </div>

                <div>
                  <p className="text-4xl font-bold text-accent-text">
                    Top 5%
                  </p>
                  <p className="text-sm text-muted">
                    All India Ranking
                  </p>
                </div>
              </div>

              <p className="leading-relaxed text-muted">
                {item.description}
              </p>

            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
