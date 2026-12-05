---
# Copy this file to src/content/posts/<your-slug>/index.md and put its images in the same folder.
title: The Title Readers See on the Page
slug: your-slug-here            # the URL becomes /posts/your-slug-here/ (never change it once live)
description: One or two sentences for the cards, the standfirst under the title, and search results (50 to 300 characters).
# seoTitle: Optional shorter or punchier title just for Google (70 characters max)
# seoDescription: Optional description just for Google (170 characters max)
topic: Philosophy               # Philosophy, Science, Business, Tech, Equality, Careers or General
tags: [Metaphysics, Identity]
date: 2026-12-04                # first published
# updated: 2026-12-20           # the latest real revision: the byline says "Updated 20 Dec 2026" and Google gets it as the modified date.
#                                 On its own it does NOT move the post in lists (fix a typo without bumping it).
# listDate: 2026-12-20          # your call: where the post sits in lists. Set it to bring a revised post back to the top;
#                                 its card then says "Updated <date>". Leave it out to list by first-published date.
cover: ./cover.jpg
coverAlt: Describe the cover image for people who can't see it
# coverCredit: Credit: Photographer name
# canonical: https://example.com/original  # only if it was first published somewhere else
# draft: true                   # hides the post from the site
# The three posts at the bottom. Leave any out and it's picked for you. Use post slugs.
# Only posts from 2020 onwards, or ones in the Surprise me list (SURPRISE in src/data/site.ts).
# rabbitHole:
#   similar: the-special-composition-question      # a close match from the same category
#   vaguelySimilar: integrated-information-theory  # shares a theme or tag, any category
#   different: a-short-guide-to-technical-debt     # something else entirely
---

The first paragraph is shown larger, as the lead.

## Headings use two hashes

Normal paragraphs, **bold**, _italic_ and [links](/posts/the-ship-of-theseus/).

Highlight a key sentence inside a paragraph like this: :hl[this part gets the highlighter].

:::key[In short]
A box for the key idea or takeaway. The label in brackets is optional.
:::

:::quote{cite="David Chalmers"}
A big pull quote, in Fraunces. The cite is optional.
:::

:::define[Existence Monism]
A formal definition. Write the plain-English version first (optional), then the formula as the last line.

∃x(Cx ∧ ∀y(Cy → x=y))
:::

:::figure
![Alt text describing the image](./diagram.png)

The caption goes here. :credit[Credit: Where it came from]
:::

::youtube{id="keBh_LK5Ha4"}

> An ordinary quote, with a line down the side.

```js
const code = 'is highlighted when the site builds';
```
