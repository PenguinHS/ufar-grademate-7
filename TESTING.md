# Manual testing record

Tested by Hrant in the browser: on the live link (https://penguinhs.github.io/ufar-grademate-7/) and by opening `index.html` from a laptop. Each row below was tried by typing the input and pressing the button of the tool.

## Average

| Input | Expected result | Actual result |
|---|---|---|
| `10, 14, 16` | Average 13.33 | Average: 13.33 / 20 (green box) |
| Empty box | Error message | "Please enter one or more grades." (red box) |
| `14,,16` | Error message | "Use valid grades from 0 to 20, separated by commas." (red box) |
| `14, abc` | Error message | Same error message (red box) |
| `25` | Error message (above 20) | Same error message (red box) |

## Weighted average

| Input | Expected result | Actual result |
|---|---|---|
| Grade 10 coef 1; grade 20 coef 3 | 17.50 | Weighted average: 17.50 / 20 (green box) |
| Grade filled, coefficient empty | Error message | "Complete each row with a grade (0–20) and a positive coefficient." (red box) |
| Grade 25 | Error message | Same error message (red box) |
| Click "+ Add grade" | A new row appears | A third row with Grade and Coefficient appeared |
| One row completely empty | Row is skipped | The result was calculated from the filled rows only |

## Final exam target

| Input | Expected result | Actual result |
|---|---|---|
| Current 12; final 40%; target 14 | Need 17 | Required final grade: 17.00 / 20 (green box) |
| Current average empty | Error message | "Please fill in all three fields." (red box) |
| Current 12; final 40%; target 20 | Above the maximum | "You would need 32.00 / 20, which is above the maximum." (red box) |
| Current 18; final 40%; target 10 | Already reached | "You have already reached this target, even with 0 on the final." (green box) |
| Current 25 | Error message | "Enter grades from 0–20 and a final weight from 1–100%." (red box) |

## Pass or fail

| Input | Expected result | Actual result |
|---|---|---|
| Grade 12; passing grade 10 | Passed | Passed! Grade: 12.00 / 20 (green box) |
| Grade 8; passing grade 10 | Not passed | Not passed. Passing grade is 10.00 / 20. (red box) |
| Grade empty | Error message | "Enter both grades as numbers from 0 to 20." (red box) |
| Grade 25 | Error message | Same error message (red box) |

## Page and deployment

| Check | Expected result | Actual result |
|---|---|---|
| Open the live link | The app works | The page opens and all four tools work |
| Open `index.html` from the laptop | The app works | The page opens and all four tools work |
| Tool buttons in the header | The page scrolls to the chosen tool | The page scrolls to the chosen card |
| GitHub Action "Project check" | Passes on `main` | Green check on `main` |

## Bugs found and fixed

1. **Missing input checks (Average, Weighted average, Final exam, Pass or fail).** The first versions of the four tools had no checks. An empty box was counted as 0, and a grade above 20 was accepted. For example, `14,,16` gave an average of 10.00, and an empty "Current average" was treated as 0. We added checks for empty boxes, text instead of numbers, and values outside 0–20. This was fixed in pull request #5 (Final exam) and in the final versions in pull request #7.
2. **Wrong description of the bug in our own pull request.** In an early pull request description we wrote that an empty field gives `NaN`. When we looked at the code again, we saw that an empty field becomes 0, and an empty weight can give `Infinity`. We corrected our understanding and this record.
3. **Weighted average missing from its pull request (#2).** The pull request first changed only `index.html`. The review ("Files changed") showed that `features/feature2.js` was missing, so the calculation code was not part of the pull request. The reviewer asked for a change, the author added the file, and the pull request was approved and merged.
4. **Duplicate section in `index.html`.** After merging, the page had an old "Feature 3" section from the starter template next to the real Final exam section, and the new section was missing its closing `</section>` tag. We replaced the section, and the final `index.html` has exactly one section for each of the four tools.
5. **Direct commits to `main`.** At the beginning one teammate committed to `main` directly (two commits, before the first pull request). We noticed it in the commit history and turned on branch protection, so `main` can only be changed through a pull request with one approval.
