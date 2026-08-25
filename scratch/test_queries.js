import { processNaturalLanguageCraving } from '../src/services/api.ts';

const queriesToTest = [
  'spicy',
  'cheesy',
  'crispy',
  'sweet',
  'healthy',
  'comfort food',
  'late night',
  'date night',
  'biryani',
  'pizza',
  'chicken',
  'food under ₹300'
];

console.log("=== CRAVIO 12-QUERY INTELLIGENCE TEST ===");

let passed = true;

queriesToTest.forEach((query) => {
  const results = processNaturalLanguageCraving(query);
  const count = results.length;
  if (count === 0) {
    console.error(`❌ FAILED query "${query}": returned 0 results`);
    passed = false;
  } else {
    const topMatch = results[0];
    console.log(`✅ PASSED "${query}": ${count} results found. Top match: "${topMatch.dish.name}" (${topMatch.matchScore}% Match - ${topMatch.matchReason})`);
  }
});

if (passed) {
  console.log("\n🎉 ALL 12 QUERIES PASSED WITH 100% SUCCESS & ZERO BLANK SCREENS!");
} else {
  console.error("\n❌ SOME QUERIES FAILED!");
}
