import type { Build, EquippedStigma, StigmaSlot, TraitEffect } from "@/data/types";

const SLOTS: StigmaSlot[] = ["top", "left", "bottom", "right"];

/** Compact payload stored in ?b= */
type Payload = {
  v: 1 | 2;
  w?: [string, number, number]; // weapon id, level, dupe
  s: Array<
    [
      string,
      string,
      string | null,
      number,
      Array<[string, "flat" | "percent", number]>,
    ]
  >; // set, slot, grade, level, subs
  t: string[]; // general trait ids
  /** Might skills: [id, level, optional?] */
  m?: Array<[string, number, boolean?]>;
};

function mightsOf(build: Build): { id: string; level: number; optional?: boolean }[] {
  const raw = (build as Build & { might?: unknown }).might;
  if (!raw) return [];
  return (Array.isArray(raw) ? raw : [raw]) as {
    id: string;
    level: number;
    optional?: boolean;
  }[];
}

function toPayload(build: Build): Payload {
  const mights = mightsOf(build);
  return {
    v: 2,
    w: build.weapon
      ? [build.weapon.id, build.weapon.level, build.weapon.dupe]
      : undefined,
    s: build.stigmas.map((p) => [
      p.set,
      p.slot,
      p.grade ?? null,
      p.level,
      p.subs.map(
        (e) => [e.stat, e.type, e.value] as [string, "flat" | "percent", number],
      ),
    ]),
    t: build.generalTraits.slice(0, 12),
    m:
      mights.length > 0
        ? mights
            .filter((x) => x?.id)
            .map((x) => [x.id, x.level ?? 5, !!x.optional] as [string, number, boolean?])
        : undefined,
  };
}

function fromPayload(p: Payload): Build | null {
  if (!p || (p.v !== 1 && p.v !== 2) || !Array.isArray(p.s) || !Array.isArray(p.t))
    return null;

  const stigmas: EquippedStigma[] = p.s
    .filter((row) => Array.isArray(row) && row.length >= 4)
    .map((row) => {
      const [set, slot, grade, level, subs] = row;
      const piece: EquippedStigma = {
        set: String(set),
        slot: (SLOTS.includes(slot as StigmaSlot) ? slot : "top") as StigmaSlot,
        level: Math.max(1, Math.min(25, Number(level) || 1)),
        subs: (Array.isArray(subs) ? subs : [])
          .filter((e) => Array.isArray(e) && e.length >= 3)
          .map(
            ([stat, type, value]) =>
              ({
                stat: String(stat),
                type: type === "percent" ? "percent" : "flat",
                value: Number(value) || 0,
              }) as TraitEffect,
          )
          .slice(0, 3),
      };
      if (grade === "SS" || grade === "EX") piece.grade = grade;
      return piece;
    });

  const bySlot = new Map(stigmas.map((s) => [s.slot, s]));
  const ordered = SLOTS.map(
    (slot) =>
      bySlot.get(slot) ??
      ({
        set: stigmas[0]?.set ?? "",
        slot,
        level: 1,
        subs: [],
      }) as EquippedStigma,
  ).filter((s) => s.set);

  const build: Build & { might?: { id: string; level: number; optional?: boolean }[] } = {
    id: "custom",
    name: "Custom",
    stigmas: ordered.length ? ordered : stigmas,
    generalTraits: p.t.map(String).filter(Boolean).slice(0, 12),
  };

  if (p.w && Array.isArray(p.w) && p.w[0]) {
    build.weapon = {
      id: String(p.w[0]),
      level: Math.max(1, Math.min(60, Number(p.w[1]) || 1)),
      dupe: Math.max(1, Math.min(5, Number(p.w[2]) || 1)),
    };
  }

  if (Array.isArray(p.m) && p.m.length > 0) {
    build.might = p.m
      .filter((row) => Array.isArray(row) && row[0])
      .map((row) => ({
        id: String(row[0]),
        level: Math.max(1, Math.min(5, Number(row[1]) || 5)),
        optional: !!row[2],
      }));
  }

  return build;
}

function toBase64Url(json: string): string {
  if (typeof btoa === "function") {
    const bin = encodeURIComponent(json).replace(/%([0-9A-F]{2})/g, (_, h) =>
      String.fromCharCode(parseInt(h, 16)),
    );
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  }
  return Buffer.from(json, "utf8").toString("base64url");
}

function fromBase64Url(s: string): string | null {
  try {
    const b64 = s.replace(/-/g, "+").replace(/_/g, "/");
    const pad = b64.length % 4 === 0 ? "" : "=".repeat(4 - (b64.length % 4));
    if (typeof atob === "function") {
      const bin = atob(b64 + pad);
      const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
      return new TextDecoder().decode(bytes);
    }
    return Buffer.from(b64 + pad, "base64").toString("utf8");
  } catch {
    return null;
  }
}

/** Encode a custom build into a short URL-safe string for ?b= */
export function encodeBuild(build: Build): string {
  return toBase64Url(JSON.stringify(toPayload(build)));
}

/** Decode ?b= back into a Build, or null if invalid */
export function decodeBuild(raw: string | null | undefined): Build | null {
  if (!raw) return null;
  try {
    const json = fromBase64Url(raw);
    if (!json) return null;
    const data = JSON.parse(json) as Payload;
    return fromPayload(data);
  } catch {
    return null;
  }
}

/** Build a shareable URL for the current page + custom build */
export function buildShareUrl(build: Build, pathname?: string): string {
  const path =
    pathname ??
    (typeof window !== "undefined" ? window.location.pathname : "");
  const params = new URLSearchParams();
  params.set("tab", "build");
  params.set("b", encodeBuild(build));
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  return `${origin}${path}?${params.toString()}`;
}
