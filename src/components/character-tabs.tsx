"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

type Tab = { key: string; label: string; content: ReactNode };

export function CharacterTabs({ tabs }: { tabs: Tab[] }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const fromUrl = searchParams.get("tab");
  // Shared custom builds use ?b= only — open Build tab automatically
  const hasShare = !!searchParams.get("b");
  const initial =
    fromUrl && tabs.some((t) => t.key === fromUrl)
      ? fromUrl
      : hasShare && tabs.some((t) => t.key === "build")
        ? "build"
        : tabs[0].key;

  const [active, setActive] = useState(initial);

  useEffect(() => {
    if (fromUrl && tabs.some((t) => t.key === fromUrl) && fromUrl !== active) {
      setActive(fromUrl);
    } else if (!fromUrl && hasShare && active !== "build") {
      setActive("build");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fromUrl, hasShare]);

  const open = (key: string) => {
    setActive(key);
    const params = new URLSearchParams(searchParams.toString());
    // Don't force tab= into the URL when a share code is present (keeps link pretty)
    if (key === tabs[0].key || (hasShare && key === "build")) {
      params.delete("tab");
    } else {
      params.set("tab", key);
    }
    const q = params.toString();
    router.replace(q ? `${pathname}?${q}` : pathname, { scroll: false });
  };

  return (
    <div className="space-y-5">
      <div className="flex gap-1 overflow-x-auto border-b border-border [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => open(t.key)}
            className={`-mb-px whitespace-nowrap border-b-2 px-3 py-2 text-sm font-medium transition ${
              active === t.key
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div>{tabs.find((t) => t.key === active)?.content}</div>
    </div>
  );
}
