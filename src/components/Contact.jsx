import Section from "./Section";
import { links } from "../data/profile";

const ROWS = [
    { label: "Email", value: links.emailText, href: links.email, icon: "bx-envelope" },
    { label: "LinkedIn", value: "linkedin.com/in/firhanalisofi", href: links.linkedin, icon: "bxl-linkedin" },
    { label: "GitHub", value: "github.com/firhaanali", href: links.github, icon: "bxl-github" },
    { label: "WhatsApp", value: "+62 821 3229 6483", href: links.whatsapp, icon: "bxl-whatsapp" },
];

const Contact = () => (
    <Section id="contact" lead="06 · Contact" title="Get in touch">
        <div className="grid gap-2 sm:grid-cols-[180px_1fr] sm:gap-8">
            <div className="hidden sm:block" />
            <div>
                <p className="max-w-xl text-[17px] leading-8 text-ink-2">
                    Open to conversations about data analytics and e-commerce. Email or LinkedIn reaches me fastest.
                </p>
                <ul className="mt-8 divide-y divide-line border-y border-line">
                    {ROWS.map((r) => (
                        <li key={r.label}>
                            <a
                                href={r.href}
                                target={r.href.startsWith("http") ? "_blank" : undefined}
                                rel="noreferrer"
                                className="group grid grid-cols-[24px_96px_1fr] items-center gap-3 py-4"
                            >
                                <i className={`bx ${r.icon} text-lg text-ink-3`}></i>
                                <span className="font-mono text-xs text-ink-3">{r.label}</span>
                                <span className="truncate text-[15px] text-ink group-hover:text-accent-ink">{r.value}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    </Section>
);

export default Contact;
