# Bitburner Workshop — investigate, fix, measure

Learn software engineering through [Bitburner](https://github.com/bitburner-official/bitburner-src).
This is an independent, AI-assisted community project inspired by real problems
encountered while developing our own scripts. It is not an official game tutorial.

The exercises are **runnable but deliberately imperfect**. The objective is not
to finish the game faster: it is to diagnose a problem, change the code, and
demonstrate that your change improves it. Worked answers and complete reference scripts live in a clearly marked spoiler folder in this repository. The first hints are deliberately generous.

## Start in the game

After completing the game's introductory tutorial, go to the Terminal on home:

```text
home
wget https://raw.githubusercontent.com/MooMF/bitburner-workshop/main/workshop.js workshop.js
run workshop.js
run workshop.js 01
```

No prior coding knowledge is assumed. Start with 01, even if you have never
written a line of JavaScript. The guide explains running a program, reading
its output, opening the editor, making a small change and trying again.

Follow the instructions printed by the workshop. Each exercise is downloaded
separately, so you decide what to explore. If you already edited a file, **don't
download over it**: use a new filename or back up your changes. No updater
overwrites your work; the workshop guide only prints commands. The exercises
only inspect game state and print results. They do not spend money, gain access,
deploy scripts or modify the network.

## Investigations

| Exercise | What you are investigating |
|---|---|
| 01 | An inventory that counts some hosts more than once |
| 02 | A network report that misses distant hosts |
| 03 | A RAM dashboard with a misleading fleet percentage |
| 04 | A diagnostic report that breaks on a particular data type |
| 05 | A sampling loop that repeatedly reads unchanged data |

For every investigation:

1. Run the starter and record its output.
2. Describe the symptom before changing code.
3. Form a hypothesis. Read the in-game API documentation as needed.
4. Make the smallest useful change.
5. Repeat the same observation and compare it with the success criteria.
6. Try a different input or game state. Explain any remaining limitations.

If you're stuck: `run workshop.js 01 --hint 1`, then `--hint 2` or `--hint 3`.
All hints are opt-in. Hint 1 directs attention to the symptom; hint 2 gives a
concept or direction. Across the workshop, these hints become less prescriptive
as learners gain experience. The first exercise explains the programming
constructs directly; later investigations increasingly ask learners to reason
from evidence and consult the documentation themselves. Hint 3 is different:
it prints a URL to a worked explanation in this repository's spoiler folder.
The explanation stays collapsed until you choose to reveal it. No automation-suite checkout is required.
Open it when you want a full breakdown of the problem, how to fix it, how to
verify the result and how to improve further. It is deliberately a spoiler.
There is no penalty for requesting hints.

Some game networks may not reproduce a defect naturally. The guide gives
example inputs so you can reason about them; the offline fixtures below
reproduce the intended symptoms independently of your game.

## For contributors

The workshop is driven by our actual discoveries, not a fixed progression
walkthrough. When we encounter a bug, confusing metric or performance issue,
we turn it into a small, isolated investigation. A new exercise must include
an observable symptom, a reproducible input, success criteria, two progressively specific
hints, a linked worked explanation (hint 3), and a test demonstrating the intended defect. It must not require
later-game unlocks unless explicitly gated or opt-in. Start from no assumed
coding knowledge; gradually remove scaffolding as the learner gains tools.
Earlier hints may name constructs and show small edits, while later hints
should point toward an experiment or concept rather than supplying a solution.
Avoid obscure riddles: a useful hint narrows the investigation. Publish the
worked explanation and reference script under `answers-spoilers/` before adding the
lesson. Keep the answer text behind a collapsed spoiler section. Use the matching
script basename with a .md extension; explain the
cause, the code change, how to test it and any remaining improvements.

Keep worked answers and complete reference scripts exclusively within the
`answers-spoilers/` folder. Keep later-game spoilers out of the beginner path,
and keep large operational scripts, private configuration, telemetry and personal
data out of this repository. Use generic
examples. Prefer bounded, non-destructive starter scripts. A starter failing
its stated objective is intentional, not a regression; it still must run and
make the symptom observable.

### Check the starter fixtures

With Node.js 20+ installed, clone this repository and execute:

```sh
node --test starters.test.mjs
```

These tests check the *intended imperfect behaviour*, not the learner's edits.
They use small mock Netscript objects; they do not replace live-game testing.
The first five exercises are mock-tested; live integration remains unverified.

<details>
<summary>Optional reference implementations (spoilers)</summary>

See [Answers — spoilers](answers-spoilers/) for worked explanations and example
fixes. They are not the only possible solutions and are never downloaded by the
Workshop guide. You do not need the automation suite. If you installed an older
version of `workshop.js`, download the guide again using the command above to
refresh the answer links; leave your edited exercise files untouched.

</details>
