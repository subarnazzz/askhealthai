"use client";
import { animate } from "framer-motion";

export const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
        e.preventDefault();
        const targetId = href.replace("#", "");
        const elem = document.getElementById(targetId);
        if (elem) {
            const targetPos = elem.getBoundingClientRect().top + window.pageYOffset - 80;
            animate(window.scrollY, targetPos, {
                type: "spring",
                stiffness: 100,
                damping: 20,
                onUpdate: (latest) => window.scrollTo(0, latest)
            });
        }
    }
};
