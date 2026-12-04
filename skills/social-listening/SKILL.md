---
name: social-listening
description: "Find out what buyers say about a product category in public: the problems they name, the words they use, the alternatives they compare, and how often each theme comes up. Reads public posts and threads only, records each source with a link and read date, and keeps no names, handles or other personal data. Use for social listening, brand mentions, what people say about us or competitors, voice of customer from Reddit, Hacker News, forums, reviews or social posts, buyer language, category sentiment."
metadata:
  version: 0.1.0
  pack: marketing-intelligence
---

# Social listening

The point is buyer language and recurring problems, written down with sources, so positioning and copy start from what people actually say. It is not monitoring people, and it is not a sentiment score.

## 1. Scope

Agree, in writing, before reading anything:

- **Question.** One decision this feeds (for example "which pain leads the landing page"). No question, no listening run.
- **Category terms.** The words buyers use for the problem and the category, the product name, and up to five named alternatives.
- **Sources.** Public pages a logged-out visitor can read: subreddits, Hacker News, public forums, public review sites, public social posts. Name each one.
- **Window.** A date range, for example the last 90 days.

Check each source's terms and robots rules before reading it. If a source needs a login, an API key the person has not connected, or scraping its terms forbid, leave it out and say so. Do not create accounts.

## 2. Collect

Use the search and fetch tools the host provides. For each item kept, record:

| Field | Rule |
|---|---|
| Link | The public URL |
| Source | Community or site name |
| Date | Post date, and the date you read it |
| Quote | The buyer's words, under 30 words, verbatim |
| Theme | Problem, outcome wanted, alternative named, objection, or price |

**No personal data.** Do not record usernames, handles, real names, photos, locations, employers or anything that identifies the author. Do not follow a person across posts or build a profile of anyone. If a quote identifies its author on its own, paraphrase it and mark it `[paraphrased]`.

Keep the raw collection under `.marketing/private/listening/<date>.md` when a `.marketing/` workspace exists; otherwise keep it in the reply only.

## 3. Read

Group quotes by theme. For each theme report:

- how many items mention it, out of how many collected, and from how many distinct sources;
- two or three representative quotes with links;
- the exact phrases buyers repeat, which copy can borrow.

Every theme and every lead carries its links and the date you read them, including items you only saw as search snippets; label those `[snippet, not fetched]`. Report exact counts, not percentages or "roughly", below 30 items. Say what the sample cannot show: public posters are not all buyers, loud complaints are over-represented, and one thread can dominate a theme. A theme seen in one source only is a lead, not a finding.

Do not produce a sentiment score, a share of voice figure or a trend line unless the collected items support it and the method is stated.

## 4. Hand off

Write `.marketing/work/<week>/buyer-language.md` (themes, counts, phrases, links, read dates; no personal data) when the workspace exists. Name the one decision the findings support and what would change it. Threads worth a reply go to `community-replies` as candidates, not drafts.

## Never

- Post, reply, vote, follow, message or join a community from the agent.
- Collect personal data, de-anonymise anyone, or profile individuals.
- Read private groups, logged-in areas, or sources whose terms forbid automated reading.
- Invent quotes, counts or sources, or present one loud thread as the market's view.
