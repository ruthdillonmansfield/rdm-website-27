---
title: What is the Principle of Explosion in Logic?
slug: anything-follows-from-a-contradiction
description: 'Anything follows from a contradiction: Ex Contradictione Quodlibet. A moon made of cheese. Five-sided triangles. Decapod felines. Time flowing backwards. A non-existent universe.'
seoDescription: Anything follows from a contradiction. A moon made of cheese. Five-sided triangles. Here's the short proof of why, and how paraconsistent logic escapes it.
topic: Philosophy
tags:
- Philosophy
- Logic
date: '2017-09-16'
updated: '2025-06-15'
listDate: '2025-06-15'
cover: ./wallace-gromit.png
coverAlt: ''
coverCredit: 'Wallace & Gromit: A Grand Day Out (1989) Directed by Nick Park. Aardman Animations.'
rabbitHole:
  similar: what-is-paraconsistent-logic
  vaguelySimilar: virtues-and-vices-of-ockhams-razor-philosophy
  different: how-i-built-battleships-in-react
---

_Originally published on 16th September 2017, and updated on 15th June 2025_

---

:hl[Anything follows from a contradiction.]

A moon made of cheese. Triangles with five sides. Cats with ten legs. Time flowing backward.

This bizarre fact stems from a fundamental principle in formal logic known as the **Principle of Explosion**, also called _Ex Contradictione Quodlibet_ or _Ex Falso Quodlibet_. It’s foundational to classical logic (and other systems of logic), and vital for understanding how we argue, debate, and reason.

I love formal logic (yes, I know  –  don’t worry  –  I have some other marginally less dry interests too..!) and Ex Contradictione Quodlibet is my favourite proof.

What this proof shows us is that in classical logic, accepting a contradiction allows any statement to follow.

So – how does the Principle of Explosion work?

## Proving the Principle of Explosion

The Principle of Explosion starts with a simple but startling premise:

:::key[The principle of explosion]
Any statement, no matter how absurd, follows from a contradiction.
:::

Okay, so the moon won’t suddenly transform into cheese if you colloquially contradict yourself. But if you could somehow make that contradiction logically true, then anything you imagine – however fantastical – would logically follow.

If any statement is both true and not true, then anything we can think of also becomes true. Let’s look under the hood of the proof and walk through its four steps.

## 1) **Assume there’s a contradiction**

Let’s start with a contradiction. In order to prove that anything follows from one, we need to assume one in the first place and see what happens!

> **Premise 1:** _A_ is true, and _A_ is not true.

_"Grass is green, and grass is not green."_

From this assumption, we can derive two sub-premises to use later:

> **Premise 2:** _A_ is true (from Premise 1)
>
> **Premise 3:** _A_ is not true (from Premise 1)

- _"Grass is green"_
- _"Grass is not green"_

## 2) **The "OR" rule in logic**

Imagine you tell me, _"The grass is green, or I'm a secret agent."_ Even though the second part is completely unrelated and unlikely (unless you’re hiding something!), the whole sentence is still true because the first part – _"The grass is green"_ – is true. We're introducing an "or" – in logic we call this a **disjunction**.

:::key
_Disjunction introduction:_ if a proposition A is true, then the disjunction "A or B" is also true.
:::

Only one part of a disjunction needs to be true for the entire statement to hold.

So, from Premise 2 (A is true), we can derive by disjunction introduction:

> **Premise 4:** _A_ is true, or _B_ is true.

Here’s the curious part: B could stand for anything – even the most ridiculous or far-fetched statement. As long as A is true, "A or B" is true.

- _"Grass is green, or the Universe is a giant solid gold pyramid."_
- _"Grass is green, or all triangles have five sides."_
- _"Grass is green, or 𝐵"_ – 𝐵 can be **any proposition**

## 3) **Contradiction forces _B_ to be true**

Remember Premise 3? _A_ is not true.

This creates a logical necessity: **if _A_ is false, _B_ _must_ be true.**

> Conclusion: _B_ is true

- _"the Universe is a giant solid gold pyramid"_
- _"All triangles have five sides"_
- _"B"_ – B can be **any proposition!**

This is the Principle of Explosion in action. The presence of a contradiction makes **anything and everything** true.

## ...And that's why we ban contradictions

Well, clearly, we don't want any and every propsition to be true! The idea is obviously absurd.

So many types of logic ban contradictions altogether. This rule is known as the Principle of Non-Contradiction, [famously championed by Aristotle](https://plato.stanford.edu/entries/aristotle-noncontradiction/).

:::key
**Principle of Non-Contradiction:** A statement cannot be both true and false at the same time.
:::

The Principle of Non-Contradiction explains why we can dismantle someone's argument by proving a contradiction in someone’s argument. This is the manoeuvre we call [**Reductio Ad Absurdum**](https://iep.utm.edu/reductio/), or ‘reduction to absurdity’.

```text
Here's the proof in formal logic, in case you're interested:

P1:      𝐴 ∧ ¬𝐴 (Assumption)
P2:      𝐴 (from P1, Conjunction elimination)
P3:      ¬𝐴 (from P1, Conjunction elimination)
P4:      𝐴 ∨ 𝐵 (from P2, Disjunction introduction)
P5:      ¬𝐴 → 𝐵 (From P2 and P3, Contrapositive of disjunction)
C:       𝐵 (From P3 and P5, Modus Tollens)

This is the Principle of Explosion:

𝐴 ∧ ¬𝐴 ⊢ 𝐵
```

## Beyond classical logic: paraconsistent logics

One more complication. This proof works in most logics, including classical logic and intuitionistic logic. These logics are said to be **explosive** because they make the principle of explosion true. But there are other systems of logic, [paraconsistent logics](https://plato.stanford.edu/entries/logic-paraconsistent/), which allow contradiction. They reject the Principle of Non-Contradiction and maintain dialetheism: the idea that some statements can be both true and false.

In paraconsistent logic, contradictions are considered potentially useful and help us reason about things like wave-particle duality and paradoxes.

For example, if you take a quantum particle, it can be in two states at once (seemingly contradictory), but that’s okay within certain logics. Similarly, paradoxes like [the Liar Paradox](https://plato.stanford.edu/entries/liar-paradox/) ("This statement is false") can be handled by embracing contradictions in a controlled way.

:::figure
![Liar](./liar.webp)

:credit[Credit: Jono Hey, Sketchplanations https://sketchplanations.com/the-overview-effect] :credit[Credit: Sketchplanations]
:::

[**I wrote in detail about paraconsistent logics here.**](/posts/what-is-paraconsistent-logic/)

## A personal note

If you're here, you probably value consistency in reasoning and enjoy the process. Maybe you're even a student of philosophy, as I was! You might also consider applying these skills in unexpected ways.

These skills gave me a strong foundation for learning to code – a skill that transformed my career. If you’re in the UK, I studied at [Northcoders](https://northcoders.com). They’re fab.

