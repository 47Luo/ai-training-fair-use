import { z } from "zod";
const keys = z.array(z.string()),
  text = z.string().min(1);
export const schema = z
  .object({
    id: z.string().regex(/^C\d\d$/),
    type: text,
    title: text,
    shortClaim: text,
    fullClaim: text,
    status: z.enum(["core", "contested", "placeholder", "hypothesis", "todo"]),
    confidence: z.enum(["high", "medium", "low"]),
    confidenceBasis: text,
    jurisdiction: text,
    sourceSection: text,
    sourceQuote: z.string(),
    sourceSpan: z
      .object({
        paragraph: z.number().int().nonnegative(),
        start: z.number().int().nonnegative(),
        end: z.number().int().positive(),
      })
      .nullable(),
    relatedStatutes: keys,
    relatedCases: keys,
    relatedCitations: keys,
    supports: keys,
    rebuts: keys,
    conditions: keys,
    counterarguments: keys,
    openQuestions: keys,
    tags: keys,
    lastReviewed: z.iso.date(),
    version: text,
    route: text,
  })
  .refine(
    (c) =>
      c.status === "placeholder" ||
      (c.sourceSpan &&
        c.sourceQuote.length > 0 &&
        c.sourceSpan.end - c.sourceSpan.start === c.sourceQuote.length),
    "原文或定位缺失",
  );
export type Claim = z.infer<typeof schema>;
