"use client";

import { useState } from "react";
import { Plus, Minus } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

interface AccordionItem {
  q: string;
  a: string;
}

interface AccordionProps {
  items: AccordionItem[];
  className?: string;
}

function AccordionSingle({ q, a }: AccordionItem) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-border last:border-0">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-start justify-between gap-4 py-4 text-left group"
        aria-expanded={open}
      >
        <span className={cn(
          "text-sm font-medium transition-colors duration-200",
          open ? "text-text-primary" : "text-text-secondary group-hover:text-text-primary"
        )}>
          {q}
        </span>
        <span className="shrink-0 mt-0.5 text-text-secondary group-hover:text-accent transition-colors">
          {open ? <Minus size={16} /> : <Plus size={16} />}
        </span>
      </button>
      <div
        className={cn(
          "overflow-hidden transition-all duration-300",
          open ? "max-h-[500px] pb-4" : "max-h-0"
        )}
      >
        <p className="text-sm text-text-secondary leading-relaxed">{a}</p>
      </div>
    </div>
  );
}

export default function Accordion({ items, className }: AccordionProps) {
  return (
    <div className={cn("divide-y-0", className)}>
      {items.map((item, i) => (
        <AccordionSingle key={i} {...item} />
      ))}
    </div>
  );
}
