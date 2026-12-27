/** Zentrale Produktangaben der Marketing-Website. Keine API, keine Konfiguration. */

export const PAID_QUESTION_COUNT = 20;
export const PAID_RUNS_PER_QUESTION = 3;
export const PAID_SYSTEM_NAMES = ["ChatGPT", "Claude", "Gemini", "Perplexity"] as const;
export const PAID_MEASUREMENT_COUNT =
  PAID_QUESTION_COUNT * PAID_RUNS_PER_QUESTION * PAID_SYSTEM_NAMES.length;
export const PAID_MEASURE_MIN = 5;
export const PAID_MEASURE_MAX = 10;
export const PAID_COMPETITOR_MAX = 3;
export const PAID_DELIVERY_HOURS = 24;

export const CLAIM_MEASURES =
  "5–10 konkrete Massnahmen, nach Priorität geordnet. Du weisst, wo du anfangen musst.";

export const CLAIM_MEASUREMENTS =
  "240 KI-Messungen. 20 kaufnahe Fragen, je dreimal in ChatGPT, Claude, Gemini und Perplexity.";

export const CLAIM_PRICE_LINE =
  "Einmalig · Kein Abo · Ergebnis in der Regel innerhalb von 24 Stunden nach Audit-Start";

export const CLAIM_METHOD =
  "Wir stellen vier KI-Systemen 20 Fragen, wie sie deine potenziellen Kunden stellen könnten. Und zeigen dir, wie oft du empfohlen wirst – und wer statt dir.";

export const CLAIM_COMPETITORS = "Vergleich mit bis zu 3 Wettbewerbern";

export const CLAIM_COVERAGE =
  "Nicht jede Messung liefert eine verwertbare Antwort. Die Auswertung folgt der Abdeckung der tatsächlich vorliegenden Antworten.";

export const CLAIM_DELIVERY_FROM_START =
  "Ergebnis in der Regel innerhalb von 24 Stunden nach Audit-Start";
