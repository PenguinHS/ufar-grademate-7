# AI usage disclosure

## Tools used

- **Claude (Anthropic)**, in the Claude chat. It was used for most of the work.
- The very first version of the project files was made during the class with an AI assistant. We are not sure which model it was (Claude or ChatGPT).

The AI cannot open GitHub or our browser. All GitHub steps (repository, branches, pull requests, reviews, merging, GitHub Pages, branch protection) and all manual tests were done by the team. The AI only saw the screenshots and files that we sent.

## What we used AI for

- Reading the project description and choosing the app (Grade calculator on the 20-point scale).
- Writing the code of the four tools, and then rewriting it in a simpler style (plain `for` loops and `if/else`, no `map`, `reduce` or arrow functions), so that every team member can explain every line.
- Explaining how the code works and preparing possible questions for the demo.
- Planning how to split the work among three people, and step-by-step instructions for the GitHub website (branches, pull requests, reviews, GitHub Pages, branch protection).
- Moving our code into the structure of the course starter template (`features/feature1.js` to `feature4.js`).
- The design: green colours, centered header, then the final forest green and warm ivory design.
- Test cases, and running the code in a simulated page (19 cases) before we tested by hand in the browser.
- First drafts of README.md, TESTING.md and this file. We checked them against what really happened.

## Prompts that mattered

The prompts were written in Armenian, except the design prompt. The first six are translated and shortened.

1. "Read the PDF and the lecturer's message, and tell me what we have to do and what you suggest."
2. "All the code must be understandable to me. I do not need the most optimal code, only the simplest solution, because the lecturer can ask questions about the code."
3. "Rewrite the files completely if needed, but the result must be fully understandable."
4. "The design must be in green colours, unique and not flashy. A person who opens the app for the first time must understand it. The text at the top must be centered."
5. "Split the project equally among the three of us, so that everybody does serious work, including formulas and design."
6. "Tell me step by step how to open the repository, invite my teammates, and work with branches and pull requests on the GitHub website."
7. A design prompt in English: a refined, formal, understated academic design in forest green and warm ivory, with a serif font for headings, tabular numerals for all numbers, a clear active state for the four tool buttons, more spacing, and no changes to the calculations.

## What we had to correct

- **Empty input.** The first code counted an empty box as 0. We added checks, and wrote the cases in TESTING.md.
- **Wrong bug description.** The AI-written text for a pull request said that an empty field gives `NaN`. That was not correct (it gives 0 or `Infinity`). We corrected it.
- **Project structure.** The first skeleton used a `js/` folder. After we received the course starter template, we moved everything to its `features/` folder, because the GitHub Action checks that structure.
- **Who commits.** An early plan was that one person sends the files and another person commits them. We changed it so that every teammate commits from their own account on their own branch, because the history shows who built what.
- **Duplicate section.** The merged `index.html` contained the old template section next to the new one. We found it in the code and fixed it.
