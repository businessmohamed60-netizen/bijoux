import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import { buttonClasses, cn, EASE } from "../lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
  amount?: number;
};

/** Apparition douce au défilement. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  once = true,
  amount = 0.2,
}: RevealProps) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

type KickerProps = {
  children: ReactNode;
  tone?: "gold" | "warm" | "muted";
  align?: "left" | "center";
  className?: string;
};

/** Sur-titre : petites capitales espacées, précédées d'un filet. */
export function Kicker({ children, tone = "gold", align = "left", className }: KickerProps) {
  const color = tone === "gold" ? "text-pgold-400" : tone === "warm" ? "text-pgold-800" : "text-pstone-500";
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-[11px] font-normal uppercase tracking-[0.32em]",
        align === "center" && "justify-center",
        color,
        className,
      )}
    >
      <span aria-hidden="true" className="h-px w-8 bg-current opacity-70" />
      <span>{children}</span>
      {align === "center" && <span aria-hidden="true" className="h-px w-8 bg-current opacity-70" />}
    </p>
  );
}

type Line = { text: string; italic?: boolean };

type LineRevealProps = {
  lines: Line[];
  className?: string;
  delay?: number;
};

/** Titre révélé ligne par ligne, masqué puis glissé vers le haut. */
export function LineReveal({ lines, className, delay = 0.1 }: LineRevealProps) {
  return (
    <h1 className={className}>
      {lines.map((line, index) => (
        <span key={line.text} className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
          <motion.span
            className={cn("block", line.italic && "font-medium italic text-pgold-200")}
            initial={{ y: "105%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.1, delay: delay + index * 0.14, ease: EASE }}
          >
            {line.text}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "gold" | "outline-light" | "outline-dark";
  size?: "md" | "sm";
  className?: string;
  withArrow?: boolean;
};

export function ButtonLink({
  href,
  children,
  variant = "gold",
  size = "md",
  className,
  withArrow = true,
}: ButtonLinkProps) {
  const content = (
    <>
      <span>{children}</span>
      {withArrow && (
        <ArrowRight
          size={14}
          strokeWidth={1.6}
          className="transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </>
  );
  const classes = buttonClasses(variant, size, className);
  // Liens internes (/collection…) : routeur ; ancres (#quotidien) : lien natif
  return href.startsWith("/") ? (
    <Link to={href} className={classes}>
      {content}
    </Link>
  ) : (
    <a href={href} className={classes}>
      {content}
    </a>
  );
}
