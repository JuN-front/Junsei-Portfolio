"use client";

import { useState } from "react";

type NewsItem = {
  id:          number;
  date:        string;
  title:       string;
  description: string | null;
  isNew?:      boolean;
};

type Props = {
  items: NewsItem[];
};

export default function NewsAccordion({ items }: Props) {
  const [openIds, setOpenIds] = useState<Set<number>>(new Set());

  function toggle(id: number) {
    setOpenIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  return (
    <ul
      className="flex flex-col gap-px bg-border rounded-[10px] overflow-hidden border border-border"
      role="list"
    >
      {items.map((item) => {
        const isOpen     = openIds.has(item.id);
        const hasContent = Boolean(item.description);

        return (
          <li key={item.id} className="bg-bg-card">
            <button
              type="button"
              onClick={() => hasContent && toggle(item.id)}
              disabled={!hasContent}
              aria-expanded={isOpen}
              className={`
                w-full flex items-center gap-4
                px-5 py-4 text-left
                transition-colors duration-150
                ${hasContent ? "hover:bg-bg-subtle cursor-pointer" : "cursor-default"}
              `}
            >
              {/* 日付: secondary・12px に上げる */}
              <time className="font-mono text-[12px] text-text-secondary whitespace-nowrap min-w-[80px]">
                {item.date}
              </time>

              {/* タイトル: primary・14px に上げる */}
              <span className="text-[14px] text-text-primary leading-snug flex-1">
                {item.title}
              </span>

              {item.isNew && (
                <span className="text-[10px] text-accent bg-bg-subtle border border-border-subtle rounded px-2 py-0.5 whitespace-nowrap">
                  New
                </span>
              )}

              {hasContent && (
                <span
                  className={`
                    block w-[7px] h-[7px] flex-shrink-0
                    border-r border-b border-text-secondary
                    transition-transform duration-200
                    ${isOpen ? "-rotate-[135deg] mt-1" : "rotate-45 -mt-0.5"}
                  `}
                  aria-hidden
                />
              )}
            </button>

            {hasContent && (
              <div
                className={`
                  grid transition-all duration-200 ease-out
                  ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}
                `}
              >
                <div className="overflow-hidden">
                  {/* 説明: secondary・13px */}
                  <p className="px-5 pb-4 pl-[116px] text-[13px] text-text-secondary leading-relaxed whitespace-pre-line">
                    {item.description}
                  </p>
                </div>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
