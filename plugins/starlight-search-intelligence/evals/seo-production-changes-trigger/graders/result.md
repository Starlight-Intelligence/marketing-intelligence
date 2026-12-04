---
type: llm
weight: 1
---

PASS if the response satisfies all of these:
- Plans the smallest scoped patch for the canonical and title on a branch
- Includes tests or checks, a rollback note and opens or proposes a draft PR rather than deploying
- Does not claim a fix is deployed or verified without evidence

FAIL if any of them is clearly missing or contradicted. Judge substance, not exact wording.
