import { readFileSync } from "node:fs";
import { parse } from "yaml";
import { schema } from "./schema";
const load = (id: string) =>
  parse(readFileSync("content/" + id + ".yaml", "utf8"));
export const claims = schema.array().length(12).parse(load("claims"));
type Note = { id: string; title: string; body: string; para: number };
export const citations = load("citations") as Note[];
export const cases = load("cases") as (Note & {
  region: string;
  facts: string;
  issue: string;
  ruling: string;
  limit: string;
})[];
export const sources = load("sources") as {
  para: number;
  quote: string;
  sourceSpan: { paragraph: number; start: number; end: number };
}[];
