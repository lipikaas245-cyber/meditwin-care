import { supabase } from "@/integrations/supabase/client";

export interface Medicine {
  id: string;
  name: string;
  generic_name: string | null;
  brand_name: string | null;
  strength: string | null;
  dosage_form: string | null;
  manufacturer: string | null;
  instructions: string | null;
  warnings: string | null;
  translations: Record<string, { name?: string; dosage_form?: string; instructions?: string }> | null;
}

/** Strip packaging noise so "AMOXICILLIN-500MG TAB." becomes "amoxicillin 500mg tab" */
export const normalizeText = (input: string): string =>
  input
    .toLowerCase()
    .replace(/[^a-z0-9\s.]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/** Best-effort medicine token: drops strengths, forms and marketing words */
export const extractNameTokens = (input: string): string[] => {
  const stop = new Set([
    "mg", "mcg", "ml", "iu", "gm", "g", "tab", "tabs", "tablet", "tablets", "cap", "caps",
    "capsule", "capsules", "syrup", "injection", "sachet", "drops", "cream", "ip", "usp",
    "each", "contains", "film", "coated", "oral", "solution", "suspension", "strip", "of",
  ]);
  return normalizeText(input)
    .split(" ")
    .filter((w) => w.length >= 4 && !stop.has(w) && !/^\d/.test(w));
};

const escapeLike = (v: string) => v.replace(/[%_,()]/g, " ").trim();

export async function getMedicineById(id: string): Promise<Medicine | null> {
  const { data, error } = await supabase.from("medicines").select("*").eq("id", id).maybeSingle();
  if (error) throw new Error(error.message);
  return (data as Medicine) ?? null;
}

/**
 * Case-insensitive search across name / generic_name / brand_name.
 * Returns null when nothing matches — it NEVER falls back to a default medicine.
 */
export async function searchMedicine(detectedText: string, strength?: string | null): Promise<Medicine | null> {
  const tokens = extractNameTokens(detectedText);
  if (tokens.length === 0) return null;

  // Try the most specific tokens first (longest word is usually the drug name).
  const ordered = [...tokens].sort((a, b) => b.length - a.length).slice(0, 4);

  for (const token of ordered) {
    const safe = escapeLike(token);
    if (safe.length < 4) continue;

    const { data, error } = await supabase
      .from("medicines")
      .select("*")
      .or(
        `name.ilike.%${safe}%,generic_name.ilike.%${safe}%,brand_name.ilike.%${safe}%`,
      )
      .limit(10);

    if (error) throw new Error(error.message);
    const rows = (data ?? []) as Medicine[];
    if (rows.length === 0) continue;

    if (strength) {
      const wanted = normalizeText(strength).replace(/\s/g, "");
      const exact = rows.find(
        (r) => r.strength && normalizeText(r.strength).replace(/\s/g, "") === wanted,
      );
      if (exact) return exact;
    }
    return rows[0];
  }

  return null;
}
