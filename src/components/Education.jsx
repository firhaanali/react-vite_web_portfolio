import Section from "./Section";
import { education as e } from "../data/profile";

const Education = () => (
    <Section id="education" lead="03 · Education" title="Education">
        <div className="divide-y divide-line border-y border-line">
            <article className="grid gap-2 py-6 sm:grid-cols-[180px_1fr] sm:gap-8">
                <p className="font-mono text-xs leading-6 text-ink-3">{e.period}</p>
                <div>
                    <h3 className="text-lg font-medium text-ink">{e.degree}</h3>
                    <p className="text-sm text-ink-2">{e.school} · {e.place}</p>
                    <p className="mt-1 font-mono text-xs text-ink-3">GPA {e.gpa}</p>
                    <p className="mt-4 text-[15px] leading-7 text-ink-2">{e.summary}</p>

                    <p className="mt-6 text-sm font-medium text-ink">Programs during my studies</p>
                    <div className="mt-3 grid gap-3 md:grid-cols-2">
                        {e.programs.map((p) => (
                            <div key={p.name} className="rounded-xl border border-line bg-card p-4">
                                <p className="font-mono text-xs text-ink-3">{p.when}</p>
                                <p className="mt-2 text-[15px] font-medium text-ink">{p.name}</p>
                                <p className="text-[13px] text-ink-2">{p.org}</p>
                                <p className="mt-2 text-[13px] leading-5 text-ink-2">{p.detail}</p>
                            </div>
                        ))}
                    </div>

                    <p className="mt-6 text-sm font-medium text-ink">Key courses</p>
                    <p className="mt-2 text-[15px] leading-7 text-ink-2">{e.courses.join(" · ")}</p>
                </div>
            </article>

            <article className="grid gap-2 py-6 sm:grid-cols-[180px_1fr] sm:gap-8">
                <p className="font-mono text-xs leading-6 text-ink-3">{e.school2.period}</p>
                <div>
                    <h3 className="text-lg font-medium text-ink">{e.school2.name}</h3>
                    <p className="text-sm text-ink-2">{e.school2.detail} · {e.school2.place}</p>
                </div>
            </article>

            {e.certifications.map((c) => (
                <article key={c.name} className="grid gap-2 py-6 sm:grid-cols-[180px_1fr] sm:gap-8">
                    <p className="font-mono text-xs leading-6 text-ink-3">{c.year} · certificate</p>
                    <div>
                        <h3 className="text-lg font-medium text-ink">{c.name}</h3>
                        <p className="text-sm text-ink-2">{c.issuer}</p>
                    </div>
                </article>
            ))}
        </div>
    </Section>
);

export default Education;
