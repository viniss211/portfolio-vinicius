"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { profile } from "../data/profile";
import { Grid3X3, X, Globe } from "lucide-react";

type NavItem = { key: string; label: string; number: string; scrollId?: string };

export function Navbar() {
    const [open, setOpen] = useState(false);

    const items: NavItem[] = useMemo(
        () => [
            { key: "home", number: "01", label: "HOME", scrollId: "home" },
            { key: "work", number: "02", label: "WORK", scrollId: "projects" },
            { key: "about", number: "03", label: "ABOUT", scrollId: "about" },
            { key: "contact", number: "04", label: "CONTACT", scrollId: "contact" },
        ],
        []
    );

    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll(); // já seta ao carregar
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // trava scroll do body quando menu abre
    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [open]);

    // ESC fecha
    useEffect(() => {
        function onKeyDown(e: KeyboardEvent) {
            if (e.key === "Escape") setOpen(false);
        }
        if (open) window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [open]);

    function scrollTo(id?: string) {
        setOpen(false);
        if (!id) return;

        if (id === "home") {
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
        }

        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    // Framer: animação em cascata
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.08, delayChildren: 0.08 },
        },
        exit: {
            opacity: 0,
            transition: { staggerChildren: 0.05, staggerDirection: -1 },
        },
    };

    const item = {
        hidden: { opacity: 0, y: 10 },
        show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
        exit: { opacity: 0, y: 6, transition: { duration: 0.2 } },
    };

    return (
        <>
            <header className="sticky top-0 z-40">
                <div
                    className={[
                        "transition-all duration-300",
                        scrolled
                            ? "border-b border-white/15 bg-black/40 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.35)]"
                            : "border-b border-white/10 bg-black/20 backdrop-blur",
                    ].join(" ")}
                >
                    <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-3">
                        {/* Brand (clicável -> topo) */}
                        <button
                            type="button"
                            onClick={() => scrollTo("home")}
                            className="flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20"
                            aria-label="Voltar ao topo"
                        >
                            <div className="relative grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 text-sm font-semibold">
                                V
                                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-400 ring-4 ring-black/40" />
                            </div>

                            <div className="leading-tight text-left">
                                <div className="text-sm">
                                    <span className="bg-gradient-to-r from-emerald-300 via-white/90 to-sky-300 bg-clip-text text-transparent">
                                        vinicius
                                    </span>
                                </div>
                                <div className="text-xs text-neutral-500">software dev</div>
                            </div>
                        </button>

                        {/* Controls */}
                        <div className="flex items-center gap-2">
                            <TextPillButton label="PT" onClick={() => { }} />

                            <IconButton
                                ariaLabel="Menu"
                                onClick={() => setOpen(true)}
                                ariaExpanded={open}
                            >
                                <Grid3X3 size={18} />
                            </IconButton>
                        </div>
                    </div>
                </div>
            </header>


            <AnimatePresence>
                {open && (
                    <motion.div
                        className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setOpen(false)} // clique fora fecha
                    >
                        <div
                            className="mx-auto h-full w-full max-w-5xl px-6 py-6"
                            onClick={(e) => e.stopPropagation()} // evita fechar ao clicar dentro
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/5 text-sm font-semibold">
                                        V
                                    </div>
                                    <span className="text-sm text-neutral-200/90">menu</span>
                                </div>

                                <button
                                    className="rounded-xl border border-white/10 bg-white/5 p-2 text-neutral-200 hover:bg-white/10"
                                    aria-label="Close menu"
                                    onClick={() => setOpen(false)}
                                    type="button"
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            <motion.div
                                className="mt-14"
                                variants={container}
                                initial="hidden"
                                animate="show"
                                exit="exit"
                            >
                                {items.map((it) => (
                                    <motion.button
                                        variants={item}
                                        key={it.key}
                                        onClick={() => scrollTo(it.scrollId)}
                                        className="group flex w-full items-end gap-5 border-b border-white/10 py-6 text-left"
                                        type="button"
                                    >
                                        <span className="w-10 text-sm text-neutral-500">{it.number}</span>

                                        <span className="text-5xl font-semibold tracking-tight text-white/90 group-hover:text-white sm:text-6xl">
                                            {it.label}
                                        </span>

                                        <span className="ml-auto hidden text-sm text-neutral-500 group-hover:text-neutral-300 sm:block">
                                            ↵ enter
                                        </span>
                                    </motion.button>
                                ))}

                                <motion.div variants={item} className="mt-10 flex gap-6 text-sm text-neutral-300">
                                    <a
                                        className="hover:text-white"
                                        href={profile.links.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        ↗ github
                                    </a>
                                    <a
                                        className="hover:text-white"
                                        href={profile.links.linkedin}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        ↗ linkedin
                                    </a>
                                </motion.div>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>


    );
    function IconButton({
        children,
        ariaLabel,
        onClick,
        ariaExpanded,
    }: {
        children: React.ReactNode;
        ariaLabel: string;
        onClick: () => void;
        ariaExpanded?: boolean;
    }) {
        return (
            <button
                className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-neutral-200 transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20"
                aria-label={ariaLabel}
                aria-expanded={ariaExpanded}
                type="button"
                onClick={onClick}
            >
                {children}
            </button>
        );
    }

    function TextPillButton({
        label,
        onClick,
    }: {
        label: string;
        onClick: () => void;
    }) {
        return (
            <button
                className="hidden h-10 items-center rounded-xl border border-white/10 bg-white/5 px-3 text-sm text-neutral-200 transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20 sm:inline-flex"
                type="button"
                onClick={onClick}
                aria-label="Language"
                title="Language"
            >
                {label}
            </button>
        );
    }

}
function IconButton({
    children,
    ariaLabel,
    onClick,
    ariaExpanded,
}: {
    children: React.ReactNode;
    ariaLabel: string;
    onClick: () => void;
    ariaExpanded?: boolean;
}) {
    return (
        <button
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-neutral-200 transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20"
            aria-label={ariaLabel}
            aria-expanded={ariaExpanded}
            type="button"
            onClick={onClick}
        >
            {children}
        </button>
    );
}

function TextPillButton({
    label,
    onClick,
}: {
    label: string;
    onClick: () => void;
}) {
    return (
        <button
            className="hidden h-10 items-center rounded-xl border border-white/10 bg-white/5 px-3 text-sm text-neutral-200 transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20 sm:inline-flex"
            type="button"
            onClick={onClick}
            aria-label="Language"
            title="Language"
        >
            {label}
        </button>
    );
}
