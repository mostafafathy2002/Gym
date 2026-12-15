# GoTo Gym

A one-page product site for a strength gym: coached programmes, an exercise library with
video demos, an equipment gallery and membership plans. Plain HTML, CSS and JavaScript,
no build step, served by GitHub Pages.

## What is here

- `index.html` the page
- `gym.css` design tokens, layout, responsive rules
- `main.js` exercise library, muscle-group picker, programme links, equipment dialog, form
- `img/` compressed WebP photos

## Exercise library

Pick a muscle group (arms, shoulders, legs, chest, back, abs) and the page shows three
exercises for it with sets, reps, a form cue and a YouTube demo. Each video ID was loaded
through the YouTube IFrame player and confirmed to play in an embed before it was added.
Titles and channel names come from YouTube's own metadata.

## Photos

Photos are from [Pexels](https://www.pexels.com/license/) under the Pexels license, which
allows commercial use without attribution. They are resized and converted to WebP in this
repo. Photo pages:

- 12890881, 17559311, 3984353, 15641820 (coaching and hero)
- 13106632, 35567437, 13863727, 11183203, 12250460, 3837743, 3076512, 4162481, 4164452 (equipment)

The tour form is a front-end demo: it validates input and shows a confirmation, but it does
not send anything anywhere.
