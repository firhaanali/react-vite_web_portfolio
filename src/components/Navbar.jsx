import { useEffect, useState } from "react";

const LINKS = [
    { href: "#about", label: "About" },
    { href: "#experience", label: "Experience" },
    { href: "#education", label: "Education" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#contact", label: "Contact" },
];

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
    const [active, setActive] = useState("");

    useEffect(() => {
        document.documentElement.classList.toggle("dark", dark);
        try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch { /* storage blocked */ }
    }, [dark]);

    // Highlight the section in view, so the bar works as a table of contents.
    useEffect(() => {
        const sections = LINKS.map((l) => document.querySelector(l.href)).filter(Boolean);
        const io = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
            { rootMargin: "-45% 0px -50% 0px" },
        );
        sections.forEach((s) => io.observe(s));
        return () => io.disconnect();
    }, []);

    const link = (l) => (
        <a
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            aria-current={active === l.href ? "true" : undefined}
            className={`rounded-lg px-3 py-2 text-sm transition-colors duration-150 ${
                active === l.href ? "bg-raised text-ink" : "text-ink-2 hover:text-ink"
            }`}
        >
            {l.label}
        </a>
    );

    return (
        <nav className="fixed inset-x-0 top-0 z-50 border-b border-line bg-page/90 backdrop-blur">
            <div className="mx-auto flex h-16 max-w-5xl items-center gap-4 px-4 sm:px-6">
                <a href="#home" className="text-[17px] font-semibold tracking-[-0.01em] text-ink">
                    Firhan Ali Sofi
                </a>
                <div className="ml-auto hidden items-center gap-1 md:flex">{LINKS.map(link)}</div>
                <button
                    type="button"
                    onClick={() => setDark((d) => !d)}
                    aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
                    className="ml-auto flex h-9 w-9 items-center justify-center rounded-lg text-ink-3 transition-colors duration-150 hover:bg-raised hover:text-ink md:ml-0"
                >
                    <i className={`bx ${dark ? "bx-sun" : "bx-moon"} text-lg`}></i>
                </button>
                <button
                    type="button"
                    onClick={() => setOpen((o) => !o)}
                    aria-label="Menu"
                    aria-expanded={open}
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-2 transition-colors duration-150 hover:bg-raised md:hidden"
                >
                    <i className={`bx ${open ? "bx-x" : "bx-menu"} text-xl`}></i>
                </button>
            </div>
            {open && (
                <div className="border-t border-line bg-page px-4 py-2 md:hidden">
                    <div className="flex flex-col">{LINKS.map(link)}</div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
