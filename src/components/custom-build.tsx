"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Build } from "@/data/types";
import { decodeBuild, encodeBuild } from "@/lib/build-share";

type Ctx = {
  custom: Build | null;
  setCustom: (b: Build | null) => void;
  /** True when the current custom build was loaded from a shared link */
  fromShare: boolean;
};

const CustomBuildContext = createContext<Ctx>({
  custom: null,
  setCustom: () => {},
  fromShare: false,
});

export function CustomBuildProvider({ children }: { children: ReactNode }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const [custom, setCustomState] = useState<Build | null>(null);
  const [fromShare, setFromShare] = useState(false);
  const [ready, setReady] = useState(false);

  // Load once from ?b=
  useEffect(() => {
    const raw = searchParams.get("b");
    const decoded = decodeBuild(raw);
    if (decoded) {
      setCustomState(decoded);
      setFromShare(true);
    }
    setReady(true);
    // only on first mount / when the share param appears
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setCustom = useCallback(
    (b: Build | null) => {
      setCustomState(b);
      setFromShare(false);

      // Keep the address bar in sync so the link is always shareable
      const params = new URLSearchParams(searchParams.toString());
      if (b) {
        params.set("tab", "build");
        params.set("b", encodeBuild(b));
      } else {
        params.delete("b");
      }
      const q = params.toString();
      router.replace(q ? `${pathname}?${q}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  // Avoid flashing the wrong build before ?b= is read
  if (!ready) return null;

  return (
    <CustomBuildContext.Provider value={{ custom, setCustom, fromShare }}>
      {children}
    </CustomBuildContext.Provider>
  );
}

export const useCustomBuild = () => useContext(CustomBuildContext);
