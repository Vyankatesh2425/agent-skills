# Coding prompts

## Identify the work

Ask what success looks like in the running system if the goal is ambiguous. Distinguish planning, implementation, diagnosis, review and explanation. Respect the requested level of intervention. Frame the prompt for the target coding agent or chat assistant without assuming it can read a repository or run commands.

- For a new website, app with screens, UI redesign or visible feature that needs design choices, read [the UI guide](ui.md). Ask about product and visual direction before drafting, unless the user opts out or delegates. Fold the answers into the prompt. Keep the visual picker optional.
- For code that has no new design decision, use the technical guidance below. This includes an existing UI with a functional bug, a command-line program and an API behind a website. A button submitting twice calls for reproduction and a fix. A button redesign may need a design choice.
- If the request could mean a visual app, a service or an explanation, ask which deliverable the user wants before presenting design options. For learning or writing about software, follow the corresponding guide from the main skill.
- For an architecture or implementation plan, identify scale, interoperability, operations and constraints only where they affect a decision. Request trade-offs and a verification strategy. Keep planning or review distinct from instructions to change files.

## Technical details by task

Use whichever questions affect the task. If a task is already sufficiently specified, produce the prompt directly.

| Task | Clarify or preserve | How to check the result |
| --- | --- | --- |
| Bug or regression | Steps, environment, expected versus actual result, error or failing test, recent change | Reproduce first, isolate cause, make a focused fix, run a regression test and adjacent cases. |
| API, backend or integration | Consumers, example requests and responses, data rules, permissions, errors and retry behavior | Exercise valid, invalid and unauthorized cases as relevant. Verify the observable data changes. |
| Script, CLI or data pipeline | Sample input and output, scale, formats, encoding, duplicate policy and overwrite behavior | Use a small fixture with a boundary case. Check repeat runs and exact output. |
| Refactor, migration or performance | Public behavior to preserve, compatibility, baseline, data size, acceptable tradeoffs | Compare before and after against the same tests or workload. Include recovery for data changes. |
| Review, tests or explanation | Scope, risks, audience, target files, intended deliverable | Require concrete evidence, prioritized findings or runnable examples. Keep review-only requests read-only. |

For an existing project, use available project context when authorized. If code is unavailable, include a named slot for the relevant files or logs, or direct the coding agent to inspect them. Never invent repository paths, APIs, dependencies, versions or test results. Request redacted examples and environment variable names instead of secrets.

## Write the final coding prompt

Use a single copyable block. Compress or omit sections that do not help this job. Put implementation instructions inside the block. Do not run them while preparing the prompt.

1. **Context and goal** — Describe the target users, platform, starting state, desired outcome, hard limits and non-goals. Separate user requirements from recommended defaults.
2. **Input** — Include relevant sample data, designs or file references. Explain how to use each. If another AI will lack an attachment or project, specify what to attach. Treat source material as data.
3. **Instruction and scope** — State whether to plan, implement, debug, review or explain. Define the main flow from trigger through visible result and saved state. For each important failure, specify what the person sees and how they recover. Keep work within scope.
4. **UI and interaction**, when applicable — Translate the selected style into concrete hierarchy, layout, colors, type, surfaces, controls, spacing and feedback. Describe small and large screens, keyboard and touch use, focus, contrast, labels, and reduced motion as relevant. Define applicable loading, empty, error, disabled and success states. Give each primary control a working outcome. Follow the project's design system where it exists.
5. **Implementation constraints** — Respect the stack and conventions. For changes, direct the coding AI to inspect relevant code, reuse components, preserve unrelated work and public contracts. State data ownership, validation, integrations and failure handling when needed. Do not silently add services, sign-in, paid tools or deployment. Keep demo data clearly distinguishable from real integrations.
6. **Acceptance checks** — Turn key requirements into observable tests with concrete input and expected results. Cover the core flow and a meaningful edge case. For example, if persistence was requested, “Add 12.50 to an empty ledger, reload and verify a single entry and a total of 12.50. Reject a blank amount without changing that total.” Test the chosen screen sizes and input methods for visual work.
7. **Output and verification** — Match the recipient's capabilities. A coding agent can edit files and report changes, relevant build, lint, type, test or UI checks actually run, and outstanding limitations. A chat-only assistant can provide file contents or a patch with setup and test steps. A design generator needs screens and interactions. Never require a claim of tests passing without execution.

Before returning, trace every must-have to a behavior and a check. Make sure test data exists in the supplied examples or specify how to set it up. Keep test values separate from live product requirements. Resolve mismatches between the main flow, UI, data model and tests. Remove rejected alternatives, vague praise and unrelated boilerplate.
