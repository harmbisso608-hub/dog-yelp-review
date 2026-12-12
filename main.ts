import * as fs from "node:fs";

// Your Dog's One-Line Yelp Review of Living With You.
//
// Two stars: the lap earns praise, the schedule earns complaints,
// and the couch cuddles keep the customer coming back anyway. The
// star glyphs are part of the review, so they live in the string
// itself and count toward the character budget like any letter.
const review =
  "★★☆☆☆ Great lap, terrible schedule: breakfast arrives after the walk, the good slipper is 'not a toy,' yet I rebook daily for the couch cuddles.";

// Gate limit for this bounty: at most 199 characters, counted by
// code point so the stars each count once.
const LIMIT = 199;
const size = Array.from(review).length;
if (size === 0) {
  throw new Error("the dog had nothing to say");
}
if (size > LIMIT) {
  throw new Error(`review runs ${size} chars, over the ${LIMIT} limit`);
}

// A Yelp review squeezed into one line: reject line breaks.
for (const ch of review) {
  if (ch === "\n" || ch === "\r") {
    throw new Error("review must be a single line");
  }
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", review, "utf8");

// Confirm the file holds exactly this review before declaring
// success; a partial write would otherwise slip through quietly.
const saved = fs.readFileSync("/output/entry.txt", "utf8");
if (saved !== review) {
  throw new Error("saved review does not match the source review");
}
if (!saved.startsWith("★★☆☆☆")) {
  // The two-star rating opens the joke; guard it explicitly.
  throw new Error("review lost its star rating");
}

console.log(`review saved (${size}/${LIMIT} chars)`);
console.log(review);
