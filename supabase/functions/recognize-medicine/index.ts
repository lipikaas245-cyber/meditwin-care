import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";

interface RecognitionResult {
  raw_text: string;
  medicine_name: string | null;
  generic_name: string | null;
  brand_name: string | null;
  strength: string | null;
  dosage_form: string | null;
  manufacturer: string | null;
  confidence: number;
  legible: boolean;
}

const SYSTEM_PROMPT = `You read medicine packaging from a single camera frame.
Return ONLY a JSON object, no markdown, with these keys:
{"raw_text":string,"medicine_name":string|null,"generic_name":string|null,"brand_name":string|null,"strength":string|null,"dosage_form":string|null,"manufacturer":string|null,"confidence":number,"legible":boolean}

Rules:
- raw_text: all text you can actually read on the pack, in reading order.
- medicine_name: the active ingredient / medicine name (e.g. "Amoxicillin"). Never guess a medicine that is not visible.
- strength: e.g. "500 mg", "10 mg", "100 IU/mL". Keep the unit.
- dosage_form: Tablet, Capsule, Syrup, Injection, Sachet, Cream, Drops...
- confidence: 0 to 1, how sure you are about medicine_name AND strength.
- legible: false when the frame is blurry, too dark, too far, or shows no medicine packaging.
- If no medicine text is readable, set every name field to null, legible false, confidence 0.
- NEVER invent or default to a common medicine such as Paracetamol.`;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), {
      status,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  try {
    const apiKey = Deno.env.get("LOVABLE_API_KEY");
    if (!apiKey) return json({ error: "AI recognition is not configured." }, 500);

    const body = await req.json().catch(() => null);
    const image = body?.image;
    if (typeof image !== "string" || !image.startsWith("data:image")) {
      return json({ error: "A camera frame (data URL) is required." }, 400);
    }

    const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Lovable-API-Key": apiKey },
      body: JSON.stringify({
        model: "google/gemini-3.7-flash",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          {
            role: "user",
            content: [
              { type: "text", text: "Read this medicine pack." },
              { type: "image_url", image_url: { url: image } },
            ],
          },
        ],
      }),
    });

    if (!res.ok) {
      const detail = await res.text();
      const status = res.status;
      const message =
        status === 429
          ? "Recognition is busy. Please hold the camera steady and try again."
          : status === 402
            ? "AI recognition credits are exhausted. Please add credits to continue scanning."
            : "Recognition service error. Please try again.";
      console.error("gateway error", status, detail);
      return json({ error: message }, status === 429 || status >= 500 ? status : 502);
    }

    const data = await res.json();
    const text: string = data?.choices?.[0]?.message?.content ?? "";
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) return json({ error: "Could not read the frame. Please try again." }, 502);

    const parsed = JSON.parse(match[0]) as Partial<RecognitionResult>;
    const result: RecognitionResult = {
      raw_text: parsed.raw_text ?? "",
      medicine_name: parsed.medicine_name ?? null,
      generic_name: parsed.generic_name ?? null,
      brand_name: parsed.brand_name ?? null,
      strength: parsed.strength ?? null,
      dosage_form: parsed.dosage_form ?? null,
      manufacturer: parsed.manufacturer ?? null,
      confidence: typeof parsed.confidence === "number" ? Math.max(0, Math.min(1, parsed.confidence)) : 0,
      legible: parsed.legible !== false && !!parsed.medicine_name,
    };

    return json(result);
  } catch (err) {
    console.error("recognize-medicine failed", err);
    return json({ error: "Recognition failed. Please try again." }, 500);
  }
});
