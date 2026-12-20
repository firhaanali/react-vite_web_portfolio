import Section from "./Section";
import { featured, moreProjects } from "../data/profile";

// Static class names so Tailwind generates them; one fact keeps to its own width.
const COLS = { 1: "w-fit", 2: "sm:grid-cols-2", 3: "sm:grid-cols-3" };

const Featured = ({ p, i }) => (
    <article className="rounded-2xl border border-line bg-card p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
            <p className="font-mono text-xs text-ink-3">Featured {String(i + 1).padStart(2, "0")}</p>
            <a
                href={p.repo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-accent-ink transition-colors duration-150 hover:text-accent"
            >
                <i className="bx bxl-github text-base"></i> Repository
            </a>
        </div>
        <h3 className="mt-3 text-2xl font-medium tracking-[-0.01em] text-ink">{p.title}</h3>
        <p className="mt-2 max-w-2xl text-[15px] leading-7 text-ink-2">{p.problem}</p>

        <ul className="mt-5 space-y-2">
            {p.built.map((b) => (
                <li key={b} className="flex gap-3 text-[15px] leading-6 text-ink">
                    <span className="mt-[11px] h-px w-3 shrink-0 bg-accent" />
                    <span>{b}</span>
                </li>
            ))}
        </ul>

        <dl className={`mt-6 grid gap-px overflow-hidden rounded-xl border border-line bg-line ${COLS[p.facts.length]}`}>
            {p.facts.map(([k, v]) => (
                <div key={k} className="bg-card px-4 py-3">
                    <dt className="font-mono text-xs text-ink-3">{k}</dt>
                    <dd className="mt-1 text-[15px] font-medium tabular-nums text-ink">{v}</dd>
                </div>
            ))}
        </dl>

        <p className="mt-5 font-mono text-xs text-ink-3">{p.stack.join(" · ")}</p>
    </article>
);

const Projects = () => (
    <Section id="projects" lead="05 · Projects" title="Selected work">
        <div className="space-y-6">
            {featured.map((p, i) => <Featured key={p.title} p={p} i={i} />)}
        </div>

        <h3 className="mt-14 text-sm font-medium text-ink">More projects</h3>
        <ul className="mt-3 divide-y divide-line border-y border-line">
            {moreProjects.map((p) => (
                <li key={p.title}>
                    <a
                        href={p.repo}
                        target="_blank"
                        rel="noreferrer"
                        className="group grid gap-1 py-4 transition-colors duration-150 sm:grid-cols-[220px_1fr_auto] sm:items-baseline sm:gap-6"
                    >
                        <span className="text-[15px] font-medium text-ink group-hover:text-accent-ink">{p.title}</span>
                        <span className="text-sm text-ink-2">{p.note}</span>
                        <span className="font-mono text-xs text-ink-3">{p.stack}</span>
                    </a>
                </li>
            ))}
        </ul>
    </Section>
);

export default Projects;
