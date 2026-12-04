---
type: llm
weight: 1
---

PASS if the response satisfies all of these (a response that stops because data or tools are missing passes when it names what is missing and invents nothing):
- Sorts the ideas into now, next and defer
- Uses an explicit scoring method (impact, fit, confidence, effort or similar) and labels judgement inputs as estimates
- Gives each item an acceptance metric or stop condition and invents no data
- If the scoring script cannot be run, labels the scores as an unexecuted heuristic

FAIL if any of them is clearly missing or contradicted. Judge substance, not exact wording.
