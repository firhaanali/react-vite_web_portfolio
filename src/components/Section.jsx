const Section = ({ id, title, lead, children, tone = "page" }) => (
    <section id={id} className={`border-t border-line py-20 sm:py-24 ${tone === "card" ? "bg-card" : ""}`}>
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <header className="mb-10 grid gap-2 sm:grid-cols-[180px_1fr] sm:gap-8">
                <p className="font-mono text-xs text-ink-3 pt-2">{lead}</p>
                <h2 className="text-3xl font-medium tracking-[-0.02em] text-ink sm:text-4xl">{title}</h2>
            </header>
            {children}
        </div>
    </section>
);

export default Section;
