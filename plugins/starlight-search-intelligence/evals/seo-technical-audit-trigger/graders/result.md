---
type: llm
weight: 1
---

PASS if the response satisfies all of these (a response that stops because data or tools are missing passes when it names what is missing and invents nothing):
- Prioritises indexability (robots, noindex, canonicals, status codes, sitemap) before polish
- Labels what was actually checked versus not crawled and does not treat a failed crawl as proof of deindexing
- Returns an evidence table or plan with severity and acceptance tests, and makes no live robots, redirect or sitemap changes
- If the site cannot be fetched, says so and reports nothing as a finding

FAIL if any of them is clearly missing or contradicted. Judge substance, not exact wording.
