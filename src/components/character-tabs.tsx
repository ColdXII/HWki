"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

type Tab = { key: string; label: string; content: ReactNode };

export function CharacterTabs({ tabs }: { tabs: Tab[] }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const fromUrl = searchParams.get("tab");
  const initial =
    fromUrl && tabs.some((t) => t.key === fromUrl) ? fromUrl : tabs[0].key;

  const [active, setActive] = useState(initial);

  // Follow ?tab= when it changes (e.g. shared link)
  useEffect(() => {
    if (fromUrl && tabs.some((t) => t.key === fromUrl) && fromUrl !== active) {
      setActive(fromUrl);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fromUrl]);

  const open = (key: string) => {
    setActive(key);
    const params = new URLSearchParams(searchParams.toString());
    if (key === tabs[0].key) params.delete("tab");
    else params.set("tab", key);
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
