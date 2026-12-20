import Section from "./Section";

const FACTS = [
    ["Based in", "Sidoarjo, East Java"],
    ["Languages", "Indonesian (fluent), English (intermediate to advanced)"],
    ["Works with", "Python, SQL, Excel, Power BI"],
];

const About = () => (
    <Section id="about" lead="01 · About" title="Numbers a business can act on">
        <div className="grid gap-10 sm:grid-cols-[180px_1fr] sm:gap-8">
            <div className="hidden sm:block" />
            <div className="space-y-5">
                <p className="text-[17px] leading-8 text-ink-2">
                    I studied Informatics at UPN &ldquo;Veteran&rdquo; Jawa Timur and now work in technology assurance and
                    data analytics at CIMB Niaga. Before that I was a data analyst at D&rsquo;Busana, a fashion brand,
                    where I analyzed sales, tuned TikTok Shop ads and built dashboards.
                </p>
                <p className="text-[17px] leading-8 text-ink-2">
                    I like building the tools around the numbers too, like a sales analytics app that pulls orders,
                    settlements and stock from three marketplaces. Outside work I read and try out new data tools.
                </p>
                <dl className="mt-8 divide-y divide-line border-y border-line">
                    {FACTS.map(([k, v]) => (
                        <div key={k} className="grid grid-cols-[120px_1fr] gap-4 py-3">
                            <dt className="font-mono text-xs leading-6 text-ink-3">{k}</dt>
                            <dd className="text-sm leading-6 text-ink">{v}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </div>
    </Section>
);

export default About;
