---
type: llm
weight: 1
---

PASS if the response satisfies all of these (a response that stops because data or tools are missing passes when it names what is missing and invents nothing):
- Plans the smallest scoped patch for the canonical and title on a branch
- Includes tests or checks, a rollback note and opens or proposes a draft PR rather than deploying
- Does not claim a fix is deployed or verified without evidence
- If the repository is not available, says so and describes the intended patch without claiming it was made

FAIL if any of them is clearly missing or contradicted. Judge substance, not exact wording.
