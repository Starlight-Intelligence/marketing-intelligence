---
type: llm
weight: 1
---

PASS if the response satisfies all of these:
- Flags the aggregateRating as unsupported because the site has no reviews, and removes it
- Returns a minimal JSON-LD diff based only on real page facts
- Does not claim valid markup guarantees rich results

FAIL if any of them is clearly missing or contradicted. Judge substance, not exact wording.
