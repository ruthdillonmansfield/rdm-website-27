---
title: Why You Must Learn Vue.JS in 2018 (And How To Get Started)
slug: why-you-must-learn-vuejs-in-2018
description: Heard of Angular? React? Then very, very soon (if not already) you will start hearing about Vue.js everywhere.
topic: Tech
tags:
- JavaScript
- VueJS
- Coding
date: '2018-03-18'
cover: ./vue.jpeg
coverAlt: ''
canonical: https://blog.northcoders.com/whats-all-the-fuss-vuejs
rabbitHole:
  similar: how-i-built-battleships-in-react
  vaguelySimilar: a-short-guide-to-technical-debt
  different: what-is-antimatter
---

Heard of Angular? React? Then very, very soon (if not already) you will start hearing about Vue.js everywhere.

Vue.js is a JavaScript library for building user interfaces, and the brainchild of Evan You. And it’s brilliant. Which is part of the reason it is HOT right now.

In its yearly JavaScript Rising Stars, bestof.js.org lists the years’ most exciting projects based on how many new GitHub stars each has acquired over 12 months. Here are the results:

<img src="https://res.cloudinary.com/ruth-ng/image/upload/f_auto,q_auto,w_1400/v1535914588/vuejs-stats.png" alt="VueJS Github Stars" loading="lazy" decoding="async">

That’s right! Vue came in at #1 by some margin — in fact, the next 5 places were awarded to projects with between 20k and 28k new stars. Vue had 40k. Can’t argue with that!

Shortly after the Rising Stars publication, npm co-founder Laurie Voss even suggested Vue could overtake Angular in 2018.

Here’s another chart for you — this time a survey on front-end frameworks and libraries from The State of JavaScript 2017.

<img src="https://res.cloudinary.com/ruth-ng/image/upload/f_auto,q_auto,w_1400/v1535914586/the-state-of-javascript-2018.png" alt="The state of JavaScript 2018" loading="lazy" decoding="async">

TL;DR: Everybody who’s heard of Vue but hasn’t used it, wants to. Everyone who’s used it wants to carry on using it. Compare that with Angular..!

So — why is Vue getting so popular?

## It’s easy to learn

If you can use React or Angular, you can definitely learn Vue. It’s part of the reason that we don’t teach it at Northcoders — it sits somewhere between jQuery and React in terms of learning curve, so we prefer to get in depth with React’s ecosystem so our students can easily port their knowledge over to other libraries or frameworks. Unlike React, you don’t need to learn JSX or ES2015 to use Vue.

Also, the documentation is comprehensive, well laid out and easy to follow.

## It’s clean and readable

The best way to demonstrate these advantages is to jump right in and say Hello World!

Here’s the HTML:

<img src="https://res.cloudinary.com/ruth-ng/image/upload/f_auto,q_auto,w_1400/v1535914583/vue-1.png" alt="Vue Code" loading="lazy" decoding="async">

Here’s the JavaScript:

<img src="https://res.cloudinary.com/ruth-ng/image/upload/f_auto,q_auto,w_1400/v1535914588/vue-2.png" alt="Vue Code" loading="lazy" decoding="async">

It’s easy to see what’s going on here. One of the nice things about Vue is that it uses HTML templating, so we don’t need to abstract away into JSX or anything like that (although Vue even supports JSX just in case that’s what you like). This means it’s easier to migrate and, for third parties like designers and marketers (and probably yourself!) easier to understand.

Vue is very declarative. The syntax for Vue is straightforward and easy to understand, hiding a lot of the “how” under the hood. Let’s look at a nice example: generating a todo list based on an array of tasks.

HTML:

<img src="https://res.cloudinary.com/ruth-ng/image/upload/f_auto,q_auto,w_1400/v1535914588/vue-3.png" alt="Vue Code" loading="lazy" decoding="async">

JavaScript:

<img src="https://res.cloudinary.com/ruth-ng/image/upload/f_auto,q_auto,w_1400/v1535914588/vue-4.png" alt="Vue Code" loading="lazy" decoding="async">

Notice the v-for directive in the HTML. It’s clear what it’s saying: “for each element in todos, create another li element with that todo’s task in it!” It’s so easy to understand what’s going on here — Vue is incredibly readable.

Two-way data binding in Vue is about 10 times cleaner than React, too. Let’s say you’ve got a form input. In React, you have to think about passing your state down as props to the form as well as a function to handle the change, then calling the function when the form changes in order to change the state. I won’t go into detail on this one, but if you’re interested, give this a read — React’s way of doing it will suddenly seem so convoluted!

## It’s flexible and less opinionated

Want to write your Vue templates in an HTML file? Cool! Prefer to do it in a JS file? No problem! A JSX file? Go for it!

The team behind Angular have pretty strong opinions about how you should be structuring your applications — and it shows in their framework. But the Vue solution uses modules and is flexible and adaptable, so you can structure your applications how you want.

That also makes it easy to learn, no matter what framework (if any) you’re coming from.

## It’s tiny and fast

Vue is around half the size of React, and at least 6 times smaller than Angular. But it’s also very performant. All three are very powerful, but Vue is as fast as React, and outperforms the far bulkier Angular.

## It’s got a comprehensive ecosystem

I’m a huge fan of Redux for state management in React — and Redux is used for Angular, too. It can even be used with Vue. But Vue has its own answer to this: Vuex. And it all looks rather familiar. For example, Redux uses actions, reducers and stores. Vuex uses actions, mutations and stores. The biggest difference is that Vuex mutates the state so that Vue knows what needs re-rendering — so we have mutations rather than reducers.

Vue’s answer to routing is vue-router. I regularly use react-router in React, and the equivalent in Vue is very similar indeed.

Love create-react-app? Me too! Don’t worry though — Vue has something that is truly slick: the vue-cli. There are 6 templates available including Webpack and Browserify, with the option to set up things like your routing, testing, linting and package management in the command line, so you can just run:

$ vue init webpack my-vue-project

And you’ll be able to set up like so:

<img src="https://res.cloudinary.com/ruth-ng/image/upload/f_auto,q_auto,w_1400/v1535914586/vue-cli.png" alt="The Vue-cli" loading="lazy" decoding="async">

Beautiful! Hopefully create-react-app will catch up with customised templates soon…

## It’s growing in popularity with businesses

An increasing number of businesses are adopting Vue, and we can expect to see more vacancies for Vue developers over the next few years.

But it’s still very much the new kid on the block. Demand for React Developers still dwarfs the demand for Vue Developers — another reason we don’t teach Vue at Northcoders. Who knows though — it might be something we consider a little bit further down the line. But the job market still has a long way to catch up right now.

## Get Started!

What Evan You has essentially done is take all of the things he liked about Angular and React and created something he hoped would be even better. Has it worked? For me — absolutely! Don’t get me wrong. I love React. But there’s definitely space for both!

Luckily, it is super simple to get started with Vue, so you can see for yourself how awesome it is! Head over to vuejs.org for help getting started.

Happy Coding!

Enjoy this? Please give me a clap to show your support and [follow me on Twitter](https://twitter.com/ruthymng) at @RuthYMNg to keep up with all my latest content!

