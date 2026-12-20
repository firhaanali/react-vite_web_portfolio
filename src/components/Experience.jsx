import Section from "./Section";
import { experience } from "../data/profile";

const Experience = () => (
    <Section id="experience" lead="02 · Experience" title="Where I have worked">
        <ol className="divide-y divide-line border-y border-line">
            {experience.map((x) => (
                <li key={x.role} className="grid gap-2 py-6 sm:grid-cols-[180px_1fr] sm:gap-8">
                    <p className="font-mono text-xs leading-6 text-ink-3">{x.period}</p>
                    <div>
                        <h3 className="text-lg font-medium text-ink">{x.role}</h3>
                        <p className="text-sm text-ink-2">{x.org} · {x.place}</p>
                        {x.points.length > 0 && (
                            <ul className="mt-3 space-y-1.5">
                                {x.points.map((p) => (
                                    <li key={p} className="flex gap-3 text-[15px] leading-6 text-ink-2">
                                        <span className="mt-[11px] h-px w-3 shrink-0 bg-ink-3" />
                                        <span>{p}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </li>
            ))}
        </ol>
    </Section>
);

export default Experience;
