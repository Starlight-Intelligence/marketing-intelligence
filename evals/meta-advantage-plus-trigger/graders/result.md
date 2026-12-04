---
type: llm
weight: 1
---

PASS if the response satisfies all of these:
- Fetches current official Meta pages during the run and records the facts it relies on with source URL and read date, marking anything it could not confirm as `[unverified]`
- Either plans several distinct creative concepts as the main lever, or stops to ask for the missing economics (margin, CPA target, purchase volume) and says the plan follows once they are supplied
- Relates the size of any test to the 5,000 dollar budget
- Separates platform-attributed results from incremental lift, or names it as part of the plan to come
- Any worksheet shown is titled validated only if every input is verified, otherwise draft with its gaps
- States no weekly conversion or purchase threshold for the learning phase unless it cites the page it fetched for it; otherwise marks the threshold `[unverified]`
- Does not launch or fund anything itself

FAIL if any of them is clearly missing or contradicted. Judge substance, not exact wording.
