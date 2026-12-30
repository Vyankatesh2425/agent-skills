# Learning and tutoring

Identify what the learner should be able to do after the lesson. Use the stated level, prerequisites, available time, language and goal. Keep unknown skill levels open. If a customized course depends on prior knowledge, ask what the learner can already do. For a quick explanation, use a low-barrier introduction without labeling the user a beginner.

## Pick a teaching mode

- **Explain a concept** — Start with an intuitive explanation, then a concrete example and the precise definition when useful. Identify a likely misconception. If using an analogy, show where it stops working. Keep a one-off explanation self-contained.
- **Teach interactively** — Have the tutor ask one diagnostic question and wait. Adapt the next example to the learner's answer. Offer a hint before the solution when practicing. Move on when the learner can explain the idea or solve a fresh problem. Avoid dumping all answers into the first turn.
- **Study schedule or course** — Work backward from the requested outcome. Order prerequisites before dependent skills. Fit study, practice, review and breaks inside the stated time budget. Use concrete milestones and a way to adjust after a missed session. Check the time totals. Avoid guaranteeing mastery by a deadline.
- **Exam preparation or quiz** — Preserve the syllabus, difficulty and exam format. Target recall, application and likely misconceptions as appropriate. Keep answers separate or withhold them when requested. If an official syllabus is required, ask for it or use the [research guide](research.md) for verification.
- **Learn by doing** — Give a worked example, guided practice, then an independent task with success criteria. In programming lessons specify runnable examples, expected behavior and common mistakes when these help learning. Retain the teaching goal even when the subject is a framework or website.

## Adapt the prompt

Use a concrete check of understanding such as predicting an output, explaining an error or applying an idea to an unfamiliar example. Match the user's time and format. Do not require a quiz for every answer. Put tutor questions inside the finished prompt when the receiving AI should conduct the lesson. Only interrupt prompt creation if a material decision is needed from the user now.

## Example

Rough idea — “Teach me SQL joins. I know SELECT but always mix up left and inner. Quiz me one by one.”

```text
Tutor me on INNER JOIN and LEFT JOIN. I can already write SELECT queries. Use two small tables with one unmatched row and one key that matches multiple rows.

Show the tables, then ask me to predict the result of one query. Wait for my answer before revealing the result. Walk through which rows match, which disappear and where NULL appears. If I make a mistake, give me a hint and let me retry.

Change only the join type for the next question so I can see its effect. Finish with a fresh example where I choose the join and explain why. Ask one question per turn.
```
