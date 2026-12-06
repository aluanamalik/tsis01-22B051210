# Reflection (400-600 words)

## From first prompt to launch

My first prompt was very short and written in a hurry: "помоги срочно сделать этот проект у меня осталось очень мало времени" ("help me urgently do this project, I have very little time left"), with the course template, the submission guide and the slides attached. The AI assistant (Grok Bot) did not start with code. It first read the guide and turned my message into a structured brief: the exact repository layout, the `data-testid` and `data-section` markers, privacy limits and the facts about me that are already public. This was the most useful change from the first prompt: a vague request became a list of checkable requirements, which later became requirements.csv and tests.csv.

The first usable output was a one-page site with eight sections, a three-language switcher and my own SVG illustration. After that the work moved in small commits: design system and animations, the content file with Kazakh, Russian and English text, automated checks, fixes after review, documentation. The design changed less than the process. The biggest decisions were to keep all text in one file, `content.js`, and to keep the language buttons outside the mobile menu so they are always visible.

## What I verified

I did not trust the generated site because it "looked right". A script in a real headless Chrome checks every rule from the guide: meta tags, the eight sections, that each language button changes `<html lang>`, that the choice survives a reload, that a 375 px screen has no horizontal scroll in all three languages, alt text, insecure requests, console errors, links, page size, and that no phone number or e-mail is in the source. The first run passed 14 of 16 checks. One failure taught me something: the Behance link was reported as broken, but the problem was that Behance blocks automated clients, not that the link was wrong. I changed the check so it retries in the browser and moved Behance to a manual test, instead of hiding the failure.

The agentic review found a real defect I would not have noticed: if JavaScript failed, the whole page stayed invisible because of the scroll animation. I accepted that, corrected one suggestion (security headers through `.htaccess`, which free hosting may ignore, became meta tags), and rejected Google Fonts and a contact form because they conflict with my privacy and performance requirements.

## Remaining limitations

The most important limitation is honesty of content. The assistant did not know my major, my high school, my hobbies or all my achievements, so these are marked `FILL:` and one automated check fails until I write them myself. I also have to review the Kazakh translation personally. Manual testing with another person and all checks on the hosted InfinityFree site are still pending at the time of writing, and no teacher checkpoint meeting took place for this project, which I state openly in the checkpoints file. Translation is done in JavaScript, so without JavaScript the visitor sees only the English fallback.

## Next improvement

Next I would add a small case-study page for one of my Figma projects, with real screenshots that I own, and connect it with my interest in data: for example a dashboard design built on a real dataset. I would also run the automated checks against the hosted URL after each upload, so deployment problems are caught as early as local ones.
