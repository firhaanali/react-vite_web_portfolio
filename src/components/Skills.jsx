import Section from "./Section";
import { skills } from "../data/profile";

const Skills = () => (
    <Section id="skills" lead="04 · Skills" title="Tools I use">
        <dl className="divide-y divide-line border-y border-line">
            {skills.map((s) => (
                <div key={s.group} className="grid gap-3 py-5 sm:grid-cols-[180px_1fr] sm:gap-8">
                    <dt className="text-sm font-medium leading-8 text-ink">{s.group}</dt>
                    <dd className="flex flex-wrap gap-2">
                        {s.items.map((i) => (
                            <span key={i} className="rounded-md border border-line bg-card px-2.5 py-1 text-[13px] text-ink-2">
                                {i}
                            </span>
                        ))}
                    </dd>
                </div>
            ))}
        </dl>
    </Section>
);

export default Skills;
