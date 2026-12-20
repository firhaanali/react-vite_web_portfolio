import { links } from "../data/profile";

const LEDGER = [
    ["Now", "Technology Assurance & Data Analytics, CIMB Niaga"],
    ["Before", "Data Analyst, D'Busana"],
    ["Study", "Informatics, UPN \"Veteran\" Jawa Timur · GPA 3.85"],
];

const Hero = () => (
    <section id="home" className="pt-16">
        <div className="mx-auto grid max-w-5xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1fr_360px] md:py-24">
            <div>
                <p className="font-mono text-xs text-ink-3">Sidoarjo, Indonesia</p>
                <h1 className="mt-4 text-[40px] font-medium leading-[1.05] tracking-[-0.03em] text-ink sm:text-6xl">
                    Firhan Ali Sofi
                </h1>
                <p className="mt-5 max-w-xl text-lg leading-8 text-ink-2">
                    E-commerce data analyst. I turn marketplace sales data into forecasts, dashboards and the tools a
                    shop runs on every day.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                    <a
                        href="#projects"
                        className="inline-flex h-11 items-center rounded-[10px] bg-accent px-5 text-sm font-medium text-white transition-colors duration-150 hover:bg-accent-ink dark:text-[#0b0d14]"
                    >
                        See projects
                    </a>
                    <a
                        href={links.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex h-11 items-center gap-2 rounded-[10px] border border-line bg-card px-5 text-sm font-medium text-ink transition-colors duration-150 hover:bg-raised"
                    >
                        <i className="bx bxl-linkedin text-base text-ink-3"></i> LinkedIn
                    </a>
                    <a href={links.github} target="_blank" rel="noreferrer" className="px-2 text-sm text-ink-2 hover:text-ink">
                        GitHub
                    </a>
                </div>
            </div>

            <figure className="mx-auto w-full max-w-sm overflow-hidden rounded-2xl border border-line bg-card shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
                <img
                    src="/assets/firhan-2-900.jpg"
                    alt="Firhan Ali Sofi"
                    width="900"
                    height="1350"
                    className="aspect-[4/4] w-full object-cover object-[50%_25%]"
                />
                <dl className="divide-y divide-line">
                    {LEDGER.map(([k, v]) => (
                        <div key={k} className="grid grid-cols-[64px_1fr] gap-3 px-4 py-3">
                            <dt className="font-mono text-xs leading-5 text-ink-3">{k}</dt>
                            <dd className="text-[13px] leading-5 text-ink">{v}</dd>
                        </div>
                    ))}
                </dl>
            </figure>
        </div>
    </section>
);

export default Hero;
