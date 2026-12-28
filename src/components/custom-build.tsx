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
    const decoded = decodeBuild(searchParams.get("b"));
    if (decoded) {
      setCustomState(decoded);
      setFromShare(true);
    }
    setReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setCustom = useCallback(
    (b: Build | null) => {
      setCustomState(b);
      setFromShare(false);

      const params = new URLSearchParams(searchParams.toString());
      if (b) {
        params.set("b", encodeBuild(b));
        // Keep the URL short — Build tab is implied by ?b=
        params.delete("tab");
      } else {
        params.delete("b");
      }
      const q = params.toString();
      router.replace(q ? `${pathname}?${q}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  if (!ready) return null;

  return (
    <CustomBuildContext.Provider value={{ custom, setCustom, fromShare }}>
      {children}
    </CustomBuildContext.Provider>
  );
}

export const useCustomBuild = () => useContext(CustomBuildContext);
