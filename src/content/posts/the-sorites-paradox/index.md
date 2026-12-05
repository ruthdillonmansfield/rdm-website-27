---
title: When Does a Heap Stop Being a Heap? The Sorites Paradox
slug: the-sorites-paradox
description: Take one grain from a heap of sand and it's still a heap. Keep going and it isn't. So which grain did it? I explain the Sorites Paradox, six ways out of it, and why I think the blur lives in our words, not the world.
seoTitle: 'The Sorites Paradox: When Does a Heap Stop Being a Heap?'
seoDescription: The Sorites Paradox explained – why no single grain turns a heap into a non-heap, six proposed solutions, and an existence monist's take on vagueness.
topic: Philosophy
tags: [Metaphysics, Logic, Language, Ontology]
date: 2026-12-05
cover: ./sand-dune.jpg
coverAlt: A huge sand dune catching the last of the sunlight against a deep blue evening sky, with a few tiny figures standing on top
coverCredit: 'Photo: Kevin Wenning on Unsplash'
rabbitHole:
  similar: the-ship-of-theseus
  vaguelySimilar: what-is-paraconsistent-logic
  different: how-start-ups-should-use-cac-ltv-metrics
---

Picture a heap of sand. Y'know, a decent pile, enough to make a three-storey sandcastle complete with walls and moat.

Take away one grain. Still a heap?

_Obviously._

Take away another.

_Still a heap._

And another.

_Yes, still a heap. Why are we doing this?_

Keep going. Ten thousand grains later, you're looking at one solitary grain of sand on the table. Is _that_ a heap?

_No..._

So which grain did it? Which grain, precisely, turned a heap into a not-heap?

It's tempting to shrug at this point. But the question has been irritating philosophers for roughly 2,400 years, and I rather enjoy the centuries of intellectual anguish over something so pleasingly trivial.

This is the **Sorites Paradox** – from the Greek _sōros_, meaning "heap" – usually credited to Eubulides of Miletus, a contemporary of Aristotle with a real talent for winding people up. (He's also credited with the Liar Paradox – I wrote some stuff about that in this [other article about paraconsistent logic](/posts/what-is-paraconsistent-logic/).)

## What's the Sorites Paradox?

The argument is ridiculously simple. It needs just two premises.

1. **A million grains of sand make a heap.** (Hard to argue with.)
2. **If n grains make a heap, then n – 1 grains make a heap.** Removing one grain never turns a heap into a non-heap. (Also hard to argue with – one grain is far too small to make that kind of difference.)

Apply premise 2 a million times, and you get the conclusion:

3. **One grain of sand makes a heap.** (Or, if you're feeling bold, zero grains do.)

Each step is valid. Both premises look true. The conclusion is obviously false. Something has to give.

:::figure
![A hand tipping a small stream of sand out between its fingers](./grains-of-sand.jpg)

One grain at a time, and no single grain ever seems to matter. :credit[Photo: gaspar zaldo on Unsplash]
:::

Premise 2 is what philosophers call a **tolerance principle**: the idea that "heap" is tolerant of tiny changes. And it isn't some quirk of sand. Most of the everyday words we use are tolerant like this.

:::define[Tolerance principle]
For any number of grains n: if n grains make a heap, then n – 1 grains make a heap.

∀n (Heap(n) → Heap(n − 1))
:::

The argument also runs the other way, which I would find, if anything, even more irritating. One grain isn't a heap. Adding a grain never makes a non-heap a heap. So a million grains aren't a heap either. You can build a heap and never, at any point, make one.

## It's not really about sand

Swap "heap" for almost any everyday word and the paradox comes along for the ride.

- Pluck one hair from a man with a full head of hair. Is he bald? No. Keep plucking. When did he _become_ bald?
- Someone who is 6 foot 2 is tall. Is someone a millimetre shorter tall? And a millimetre shorter than _them_?
- At what point, exactly, does a start-up become a scale-up? (Ask a room of founders and watch the argument start.)

It gets more serious, too. The law has to draw lines all the time – adulthood at 18, the speed limit at 70 – and those lines are, in a sense, arbitrary. Nobody thinks you mature overnight on your eighteenth birthday. We just need a line _somewhere_.

And it gets more metaphysical. [The Ship of Theseus](/posts/the-ship-of-theseus/) (which I get into in another post) has the same shape: swap out one plank and it's obviously the same ship; swap out all of them and it's... well, that was the whole problem. The same goes for [the Special Composition Question](/posts/the-special-composition-question/) – when does a bunch of particles add up to an _object_? Vagueness gets everywhere.

So the stakes are higher than they look. If the Sorites works, it threatens the idea that most of our words mean anything definite at all. Naturally, then, we'll want a way out...

Before we go hunting for one, though, it's worth asking where the blur actually lives. There are really only three candidates:

- In the _world_: maybe there's a genuinely fuzzy fact about where the heap ends.
- In our _heads_: maybe there's a perfectly sharp line and we just can't see it.
- In our _words_: maybe "heap" was never given a precise boundary in the first place.

I'll show my hand early: :hl[for me, it's the words.] (Bit reductionist, sorry – takes the fun out of it a little, but stay with me!) I've argued before that [what counts as an object](/posts/what-is-an-object/) is a linguistic problem rather than a metaphysical one, and that where the Ship of Theseus begins and ends is a problem of language. Bertrand Russell got there a century ago. In a 1923 paper, he called blaming the world for vagueness the "fallacy of verbalism": mistaking the properties of words for the properties of things.

## Six solutions to the Sorites Paradox

We can deny the first premise, deny the second, or deny that the logic holds. Philosophers, being philosophers, have tried all three (and then some). As we go, keep an eye on where each one puts the blur: in the world, in our heads, or in our words.

### 1. Epistemicism: there _is_ a line, we just can't know where

:::key
**Epistemicism:** "heap" has a perfectly sharp boundary. There is a precise number of grains where a heap stops being a heap. We're just ignorant of it, and always will be.
:::

This is Timothy Williamson's view (and Roy Sorensen's), and on first meeting it sounds absolutely bonkers. Somewhere out there is grain 3,782, the one that turns a heap into a non-heap, and nobody can ever find it?

Here's the irritating thing, though. It keeps classical logic completely intact, and it's surprisingly hard to refute, and people often end up defaulting to the incredulous stare ("what the heck", unfortunately, is often not a good line of argument in the discipline of philosophy). Like [David Lewis's modal realism](/posts/celebrating-david-lewis-modal-realism/), it's the kind of view people laugh at but are never able to argue away.

### 2. Supervaluationism: true on every way of drawing the line

:::key
**Supervaluationism:** there are lots of acceptable ways to make "heap" precise. A sentence is _true_ if it comes out true on every one of them, and _false_ if it comes out false on every one.
:::

Kit Fine developed this in the 1970s. A million grains is a heap on every acceptable sharpening, so it's (super)true. One grain isn't a heap on any of them, so that's (super)false. The borderline cases are neither.

The tolerance premise comes out false, because every sharpening has _some_ cut-off. Which leaves us with a strange result: it's true that there's a grain that makes the difference, but there's no particular grain of which it's true. An existential claim with no witness. Logicians find this either elegant or deeply suspicious, depending on the day.

### 3. Degrees of truth

:::key
**Degree theories:** truth comes in degrees between 0 and 1. "10,000 grains is a heap" might be true to degree 0.97. Each step of the argument loses a tiny bit of truth, and over a million steps, it all drains away.
:::

This is the fuzzy-logic route, and it captures this idea that being a heap really does feel like a matter of degree.

The issue is that it just moves the problem. Where does "true to degree 0.5" start? We've swapped one sharp line for an infinite number of sharp lines. Critics call this the problem of artificial precision, and it's a close cousin of **higher-order vagueness**, and it haunts nearly every answer here.

### 4. Contextualism: the line moves when you look at it

:::key
**Contextualism:** the boundary of "heap" shifts depending on what you're paying attention to. Whenever you compare two neighbouring piles, the line jumps somewhere else, so it never sits between them.
:::

Diana Raffman and Delia Graff Fara have developed versions of this. It explains why the tolerance premise _feels_ so compelling: every time you check, it holds. Like trying to catch your reflection blinking.

I find this one clever. But it explains why we _believe_ the premise more than it tells us whether the premise is _true_.

### 5. Dialetheism: the borderline heap is both

:::key
**Dialetheism (or subvaluationism):** in borderline cases, "this is a heap" is _both_ true and false. The pile in the middle really is a heap and really isn't.
:::

This isn't as mad as it sounds – with the right logic, a contradiction doesn't make everything follow. (I get into this stuff in my post on [paraconsistent logic](/posts/what-is-paraconsistent-logic/).) Dominic Hyde and Graham Priest have both defended versions of it.

I admire the nerve. But I'd want a very good reason to accept true contradictions, and a pile of sand doesn't feel like one. (This is a bit hand-wavey, but if I get into this, we'll be here all day. Maybe another time.)

### 6. Bite the bullet: there are no heaps

:::key
**Nihilism about vague things:** run the argument backwards. One grain isn't a heap, adding a grain never makes a heap, so a million grains aren't a heap either. Premise 1 is false. There are no heaps (and no bald men, and no tall people).
:::

Peter Unger argued for this in a paper with the gloriously unhelpful title _There Are No Ordinary Things_. In the same year, he published one called _I Do Not Exist_. Philosophers name papers way better than most disciplines, by the way. (A quirk of academic philosophy is that academics and students alike are encouraged to write in the first person. We have fun.)

Now, this is where I have to come clean. As an existence monist, I agree with Unger that there are no heaps, though I get there a slightly different way. Existence monism is the view that there's exactly one object: the cosmos. Not a cosmos made up of lots of smaller objects – just one big thing with a wildly varied internal structure. What we call tables, trees and people are regions of it, arranged table-wise, tree-wise and person-wise. So heaps don't strictly exist. Neither do pens. Neither, strictly, do I. I said as much in [my dissertation](https://res.cloudinary.com/ruth-ng/image/upload/v1541937660/ruth-ng-dissertation-problems-with-priority-and-the-benefits-of-existence-monism.pdf): when I assert that I exist, I'm _correct_, but my assertion is _false_. (Existence monists get used to [the incredulous stare](/posts/an-existence-monist-replies-to-incredulous-stare/).)

So I'm not going to wave this one away. But on its own, nihilism doesn't make the puzzle go away – it really just moves it. Even if no heaps exist, "there's a heap of sand on the beach" is obviously the right thing to say at the beach, and "there's a heap of sand on the table" is obviously the wrong thing to say about one grain. Somewhere between the two, the sentence stops being a sensible thing to say. And we're back to asking which grain did it..!

## Where I land

So where does that leave an existence monist? Strictly speaking, I side with Unger: there are no heaps. But that was never the interesting bit. The interesting bit is when "that's a heap" is a _correct_ thing to say – and as I said further up, that question is about our words, not the world.

Here's how I see it. The sand on the beach is, strictly, a region of the one big object (for me, a region of spacetime) arranged heap-wise. At every moment, that arrangement is perfectly determinate – one grain more, one grain less, the cosmos knows exactly what it's doing. What's blurry is "heap": a label creatures like us invented to mark out regions roughly, quickly and usefully. It does its job brilliantly at the beach and terribly in a logic seminar. (We could just as well have called it a "wop". The sand wouldn't mind.)

:::figure
![A three-tiered sandcastle on a lake shore at sunset, with hills on the far side of the water](./sandcastle.jpg)

A region of the cosmos, arranged sandcastle-wise. :credit[Photo: Judy Beth Morris on Unsplash]
:::

That puts me closest to the supervaluationists – applied to when "heap" is _correct_, rather than when it's true. There are lots of acceptable ways to draw the line, and the borderline cases are just the ones where they disagree. David Lewis called this ["semantic indecision"](https://plato.stanford.edu/entries/vagueness/): we never decided exactly what "heap" picks out. And Gareth Evans gave a famously short argument that there can't be vague objects – which suits a monist just fine. There are no boundaries out there to be vague. We're drawing lines on something that has none of its own.

I'm not the only existence monist who reads vagueness this way. Terry Horgan and Matjaž Potrč (who call the one big object "the blobject" – one of my favourite articulations of existence monism for that alone, really) argue that [there can't be genuinely vague things](https://ndpr.nd.edu/reviews/austere-realism-contextual-semantics-meets-minimal-ontology/), so there are no heaps, tables or people: just the cosmos. Where we differ is a family squabble about the word "true". They define truth as correctness under whatever standards are in play, so for them "there's a heap on the beach" is literally _true_. I'd save "true" for how things strictly are, and settle for _correct_. Anyway, anyway.

Is that satisfying? Not entirely. The big leftover is higher-order vagueness. If the borderline cases are the ones where the acceptable lines disagree, which lines count as acceptable? That's blurry too, so the problem comes back one level up. But :hl[I'd rather have a fuzzy word than a fuzzy universe.]

Enough of that, for now though! I'm off to look suspiciously at the sugar bowl.

## Further reading

**Introductory: [The Sorites Paradox](https://plato.stanford.edu/entries/sorites-paradox/) – Stanford Encyclopedia of Philosophy** – Start here.

**Introductory paper: _[Vagueness](https://doi.org/10.1080/00048402308540623)_ – Bertrand Russell** – Nine pages from 1923, and where the "fallacy of verbalism" comes from. Short, witty, and (I think) still right.

**Advanced book: _Austere Realism_ – Terry Horgan and Matjaž Potrč** – Fellow existence monists, arguing from vagueness to the "blobject". I'll be real, this one is a really tough read (Horgan and Potrč have written a lot on existence monism and it was all very technical, but also brilliant).

**Advanced paper: _There Are No Ordinary Things_ – Peter Unger** – Nihilism about vague things.
