import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// v2 (final): blend of Candidate A kitchen strength + Candidate D beginner clarity.
// Revision from v1: load 10% -> 8% (about 14 g) for a safer, cheaper home pour;
// wooden crackling wick -> standard cotton CD 16 wick (about 2 g with tab) with a
// trim-to-6-mm instruction; cure 7 days -> 48 hours; added warm-tin pour and
// clothespin centering so the wick stays put. One burn-safety line kept verbatim.
const entry = `Kitchen Candle — Inspired-by Mahogany Teakwood (makes one 8 oz tin)
Wax: 170 g soy-coconut blend. Fragrance load: 8% (about 14 g) mahogany teakwood fragrance oil. Wick: one 6-inch cotton wick, size CD 16 (about 2 g with tab) — trim to 6 mm before lighting.
Melt wax to 185F (85C). Off heat, stir in fragrance for 30 seconds. Cool to 135F (57C), then pour slowly into a warm tin. Center the wick and hold with a clothespin.
Cure 48 hours at room temperature before first burn for best scent throw. Burn tip: let the melt pool reach the edge on first light (2-3 hours) to avoid tunneling.
Safety: never leave a burning candle unattended and keep away from drafts, children, and pets.`;

if (entry.length < 1 || entry.length > 1000 || !entry.trim()) {
  throw new Error("Invalid entry: must be 1-1000 chars, non-blank.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`Wrote ${entry.length} chars to entry.txt`);
