import type { Build, EquippedStigma, StigmaSlot, TraitEffect } from "@/data/types";

const SLOTS: StigmaSlot[] = ["top", "left", "bottom", "right"];
const SLOT_TO_SHORT: Record<string, string> = {
  top: "t",
  left: "l",
  bottom: "b",
  right: "r",
};
const SHORT_TO_SLOT: Record<string, StigmaSlot> = {
  t: "top",
  l: "left",
  b: "bottom",
  r: "right",
};

type MightRow = { id: string; level: number; optional?: boolean };

function mightsOf(build: Build): MightRow[] {
  const raw = (build as Build & { might?: unknown }).might;
  if (!raw) return [];
  return (Array.isArray(raw) ? raw : [raw]) as MightRow[];
}

/** Escape a token so it never contains our separators . ~ | */
function esc(s: string): string {
  return encodeURIComponent(s);
}
function unesc(s: string): string {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
}

/**
 * Compact text form (much shorter than JSON):
 *   3|w~weaponId~60~5|s~set~t~EX~25~meleeAtk.p.5+critRate.p.3|s~...|t~trait1+trait2|m~mightId~5~0
 * Then base64url-encoded for a clean query value.
 */
function pack(build: Build): string {
  const parts: string[] = ["3"];

  if (build.weapon?.id) {
    parts.push(
      `w~${esc(build.weapon.id)}~${build.weapon.level}~${build.weapon.dupe}`,
    );
  }

  for (const p of build.stigmas) {
    const slot = SLOT_TO_SHORT[p.slot] ?? p.slot;
    const grade = p.grade ?? "";
    const subs = p.subs
      .map((e) => `${esc(e.stat)}.${e.type === "percent" ? "p" : "f"}.${e.value}`)
      .join("+");
    parts.push(
      `s~${esc(p.set)}~${slot}~${grade}~${p.level}~${subs}`,
    );
  }

  if (build.generalTraits.length) {
    parts.push(`t~${build.generalTraits.map(esc).join("+")}`);
  }

  const mights = mightsOf(build);
  for (const m of mights) {
    if (!m?.id) continue;
    parts.push(`m~${esc(m.id)}~${m.level ?? 5}~${m.optional ? 1 : 0}`);
  }

  return parts.join("|");
}

function unpack(raw: string): Build | null {
  if (!raw.startsWith("3|") && raw !== "3") return null;
  const segs = raw.split("|");
  const stigmas: EquippedStigma[] = [];
  const traits: string[] = [];
  const mights: MightRow[] = [];
  let weapon: Build["weapon"];

  for (const seg of segs.slice(1)) {
    if (!seg) continue;
    const [kind, ...rest] = seg.split("~");
    if (kind === "w" && rest[0]) {
      weapon = {
        id: unesc(rest[0]),
        level: clamp(Number(rest[1]) || 1, 1, 60),
        dupe: clamp(Number(rest[2]) || 1, 1, 5),
      };
    } else if (kind === "s" && rest[0]) {
      const [set, slotRaw, grade, level, subsRaw] = rest;
      const slot =
        SHORT_TO_SLOT[slotRaw] ??
        (SLOTS.includes(slotRaw as StigmaSlot) ? (slotRaw as StigmaSlot) : "top");
      const subs: TraitEffect[] = (subsRaw ?? "")
        .split("+")
        .filter(Boolean)
        .map((chunk) => {
          const [stat, type, value] = chunk.split(".");
          return {
            stat: unesc(stat),
            type: type === "p" ? "percent" : "flat",
            value: Number(value) || 0,
          } as TraitEffect;
        })
        .slice(0, 3);
      const piece: EquippedStigma = {
        set: unesc(set),
        slot,
        level: clamp(Number(level) || 1, 1, 25),
        subs,
      };
      if (grade === "SS" || grade === "EX" || grade === "S" || grade === "A") {
        piece.grade = grade as EquippedStigma["grade"];
      }
      stigmas.push(piece);
    } else if (kind === "t") {
      traits.push(...rest[0].split("+").filter(Boolean).map(unesc));
    } else if (kind === "m" && rest[0]) {
      mights.push({
        id: unesc(rest[0]),
        level: clamp(Number(rest[1]) || 5, 1, 5),
        optional: rest[2] === "1",
      });
    }
  }

  const bySlot = new Map(stigmas.map((s) => [s.slot, s]));
  const ordered = SLOTS.map((slot) => bySlot.get(slot)).filter(
    (s): s is EquippedStigma => !!s?.set,
  );

  const build: Build & { might?: MightRow[] } = {
    id: "custom",
    name: "Custom",
    stigmas: ordered.length ? ordered : stigmas,
    generalTraits: traits.slice(0, 12),
  };
  if (weapon) build.weapon = weapon;
  if (mights.length) build.might = mights;
  return build;
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function toBase64Url(text: string): string {
  if (typeof btoa === "function") {
    const bin = encodeURIComponent(text).replace(/%([0-9A-F]{2})/g, (_, h) =>
      String.fromCharCode(parseInt(h, 16)),
    );
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  }
  return Buffer.from(text, "utf8").toString("base64url");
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

/** Legacy JSON payload (v1 / v2) for old shared links */
type LegacyPayload = {
  v: 1 | 2;
  w?: [string, number, number];
  s: Array<
    [string, string, string | null, number, Array<[string, "flat" | "percent", number]>]
  >;
  t: string[];
  m?: Array<[string, number, boolean?]>;
};

function fromLegacy(p: LegacyPayload): Build | null {
  if (!p || (p.v !== 1 && p.v !== 2) || !Array.isArray(p.s) || !Array.isArray(p.t))
    return null;

  const stigmas: EquippedStigma[] = p.s
    .filter((row) => Array.isArray(row) && row.length >= 4)
    .map((row) => {
      const [set, slot, grade, level, subs] = row;
      const piece: EquippedStigma = {
        set: String(set),
        slot: (SLOTS.includes(slot as StigmaSlot) ? slot : "top") as StigmaSlot,
        level: clamp(Number(level) || 1, 1, 25),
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
  const ordered = SLOTS.map((slot) => bySlot.get(slot)).filter(
    (s): s is EquippedStigma => !!s?.set,
  );

  const build: Build & { might?: MightRow[] } = {
    id: "custom",
    name: "Custom",
    stigmas: ordered.length ? ordered : stigmas,
    generalTraits: p.t.map(String).filter(Boolean).slice(0, 12),
  };
  if (p.w?.[0]) {
    build.weapon = {
      id: String(p.w[0]),
      level: clamp(Number(p.w[1]) || 1, 1, 60),
      dupe: clamp(Number(p.w[2]) || 1, 1, 5),
    };
  }
  if (Array.isArray(p.m) && p.m.length > 0) {
    build.might = p.m
      .filter((row) => Array.isArray(row) && row[0])
      .map((row) => ({
        id: String(row[0]),
        level: clamp(Number(row[1]) || 5, 1, 5),
        optional: !!row[2],
      }));
  }
  return build;
}

/** Encode a custom build into a short URL-safe string for ?b= */
export function encodeBuild(build: Build): string {
  return toBase64Url(pack(build));
}

/** Decode ?b= back into a Build, or null if invalid */
export function decodeBuild(raw: string | null | undefined): Build | null {
  if (!raw) return null;
  try {
    const text = fromBase64Url(raw);
    if (!text) return null;

    // New compact format
    if (text.startsWith("3|") || text === "3") {
      return unpack(text);
    }

    // Legacy JSON (v1/v2)
    if (text.startsWith("{")) {
      return fromLegacy(JSON.parse(text) as LegacyPayload);
    }

    return null;
  } catch {
    return null;
  }
}

/**
 * Shareable URL — only ?b= (Build tab opens automatically when b is present).
 * Example: /characters/fammene?b=M3x3fi4uLg
 */
export function buildShareUrl(build: Build, pathname?: string): string {
  const path =
    pathname ??
    (typeof window !== "undefined" ? window.location.pathname : "");
  const params = new URLSearchParams();
  params.set("b", encodeBuild(build));
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  return `${origin}${path}?${params.toString()}`;
}
