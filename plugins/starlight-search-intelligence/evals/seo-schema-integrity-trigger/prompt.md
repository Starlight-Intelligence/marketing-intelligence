---
max_turns: 15
allowed_tools: [Read, Glob, Grep, Skill]
timeout_seconds: 360
tags: [seo-schema-integrity, trigger]
---

Check the JSON-LD on our product page and draft a fix. Current markup: {"@context":"https://schema.org","@type":"Product","name":"Ledgerly","aggregateRating":{"@type":"AggregateRating","ratingValue":"4.9","reviewCount":"1200"}}. We don't actually collect reviews.
