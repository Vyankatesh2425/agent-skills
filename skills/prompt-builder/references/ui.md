# UI choices for software builds

Use this guide only for a new site or app with screens, an interface design or a change that requires a visual decision. A mention of a website in an email, a lesson about React, research on design trends or a bug in an existing checkout does not trigger this interview. Honor “skip questions”, “prompt only” and explicit delegation.

## Ask about the product and style

Start with the user's words and any supplied material. Keep track of confirmed choices, open questions, delegated choices and exclusions across messages. Resolve references to earlier answers. When revising, remove superseded decisions everywhere, including test expectations. Never treat example content as the user's project.

Use the host's multiple-choice question control when available. Put a sensible recommendation first with a short reason. Otherwise give numbered questions with lettered options so a reply like “1B, 2A, 3C” works. Accept free text, combinations, screenshots, “more styles”, and “choose for me”. Explain choices in terms of what people will see or be able to do. Avoid forcing a beginner to choose a framework.

Ask at most three closely related questions per round. For decisions that require an answer, wait for the reply. If the tool returns immediately, do not continue to the final prompt on a timer. Never send both a questionnaire and a speculative finished prompt.

### 1. Identify the product and direction

For every new visual project, including a redesign of an existing product, ask the following in the first round. Use the choices below.

- **Product and platform** — What are we making or changing, for whom, and on what device? Narrow plausible options using the idea. For “a gym app”, distinguish a membership website, member workout tracker, and staff management dashboard. Ask about web, mobile, desktop or multiple platforms when it changes the build.
- **Style** — Offer three or four genuinely different looks, each with a visible example in words. Name one recommendation and why. Include access to the full picker, a custom reference or delegation. A user can keep an existing design system.
- **Main outcome**, if unclear — Which action matters most? Use specific alternatives, such as booking a visit, purchasing a membership, or logging a workout.

If a value was stated, offer to keep it alongside real alternatives, without making the user retype it. If both product and style are clear, one combined confirmation suffices. Treat a completed picker response to this round as the answer. Explicit delegation of style alone settles style only. Respect a request to skip questions or have you decide everything.

### 2. Pin down the details that change the build

Use the answers to propose a compact, coherent set of defaults. Ask only about meaningful gaps. Usually one follow-up round suffices. Let the user accept a bundle or change any detail. Offer a deeper pass if they want finer control.

- **Scope and behavior** — New build or edit? Which screens, roles, main actions and edge cases matter for the first version? Identify features to leave out. For a store, ask whether checkout stops at a demo cart or uses an existing payment service. For booking, clarify availability, time zones and conflicting reservations.
- **Look and interaction** — Offer a layout and navigation model, light/dark/system theme, brand colors, type, spacing, imagery, icons and motion appropriate to the chosen style. Mention mobile adaptation. Ask for assets, copy, language, region or screenshots when relevant. Use the UI menu's detail choices.
- **Implementation** — Distinguish visual mockup, working local prototype, and connected application. Clarify persistence across refreshes or devices, accounts and roles, integrations, and what is real versus simulated. Only ask about target coding tool, stack, hosting, device support or cost if they constrain the solution. Prefer the existing stack for edits.

For example, a follow-up on an expense tracker could offer a monthly summary above a searchable list, a ledger with inline edits, or a calendar. Separately ask if expenses should be sample data, saved on the device, or synced across an account. A “dark theme” answer decides neither layout nor storage.

Stop when the main workflow, important boundaries and visual direction are settled. Only reopen a material contradiction or blocking gap. When users delegate the rest, choose proportionate defaults and label them in the prompt. If they ask for a template, preserve useful variables.

## How to present the menu

Start with the few options most relevant to the idea. Explain the practical difference in one line each and let the user mix choices or describe their own. Keep “show more styles” and “choose for me” available. A screenshot is useful when the user can name what to borrow, such as spacing, structure, or color. Do not import its unrelated content or features.

Offer the optional [visual style picker](../assets/style-picker.html) alongside the first style question when local files can be shared. Resolve it relative to this guide. Use a permitted output copy if needed. Keep the chat choices usable on their own. Do not ask the user to run code or require the picker. It works locally and sends no choices back automatically. Accept its pasted text as answers and carry over only selected settings. The previews illustrate art direction. Their sample content and layouts are not requirements.

A style describes how a product looks. Layout describes where things go. Theme controls light and dark colors. A design system supplies shared components and conventions. Offer them separately so “dark” or “bento” still leaves room to choose a look.

## Product types and the details they change

| Product | Possible primary flow | Useful choice |
| --- | --- | --- |
| Marketing site or landing page | Understand an offer and take action | One page or several, contact versus booking, where inquiries go |
| Portfolio or studio | Browse work and inspect a project | Gallery or case studies, real assets, contact path |
| Store or marketplace | Find a product and place an order | Variants, availability, cart, checkout boundary |
| Dashboard or admin tool | Find a record, inspect it and act | Filters, permissions, bulk actions and data freshness |
| SaaS or productivity app | Create work, edit it and return later | Personal or shared, autosave, undo, export |
| Mobile, tablet or desktop app | Complete a frequent task on the target device | Native or cross-platform, touch or keyboard, offline use |
| Content, learning or community | Read, learn, publish or discuss | Search, progress, authorship, visibility, moderation |
| Booking or service portal | Choose a slot, confirm and manage a booking | Time zone, conflict handling, cancellation rules |
| AI assistant or chat | Ask, inspect the answer and follow up | Source visibility, history, streaming, cancellation and retry |
| Creative tool, map or game UI | Manipulate objects or navigate a scene | Canvas tools, input methods, undo, saved state |

Include custom products, existing screens, extensions, kiosks, voice and spatial interfaces when relevant. For nonvisual interaction, ask about input, feedback, recovery and alternative controls in place of colors or type.

## Visual directions

These examples form a curated menu. They can be combined. They do not exhaust current design practice. Use plain descriptions before specialist terms. If asked about the latest platform changes or trends, verify current primary sources when available, date the answer and distinguish examples from standards.

| Direction | Visible choices | Good starting point |
| --- | --- | --- |
| Minimal | Generous space, clear sans serif, one accent | Focused tools and portfolios |
| Editorial | Serif headlines, strong image crops, readable columns | Publications and case studies |
| Swiss grid | Strict alignment, strong scale shifts, crisp rules | Design studios and catalogs |
| Quiet luxury | Restrained color, fine details, expansive imagery | Premium products and hospitality |
| Organic | Earth tones, soft contours, natural textures | Wellness and lifestyle |
| Neo-brutalism | Heavy outlines, solid shadows, bold color blocks | Campaigns and energetic brands |
| Glassmorphism | Translucent layers over color, opaque text backing | Media controls and showcases |
| Soft UI | Gentle raised surfaces with clear control edges | Small personal tools |
| Playful | Rounded shapes, friendly illustrations, lively accents | Learning and habit building |
| Synthwave | Neon contours, dark horizons, restrained glow | Music and entertainment |
| Technical | Monospace details, precision lines, status signals | Developer tools |
| Enterprise | Compact rows, precise labels, subdued color | Admin and data work |
| Material 3 Expressive | Tonal surfaces, varied shapes, expressive type | Android experiences |
| Apple-inspired | Content-led screens, familiar controls, selective glass | Apple devices |
| Fluent-inspired | Layered panels, subtle depth, familiar command bars | Desktop productivity |
| Cinematic | Full-bleed scenery, dramatic scale, legible overlays | Stories and experiences |
| Modern SaaS | Clear hierarchy, restrained neutral surfaces, purposeful accent | Business apps |
| Pixel art | Crisp pixel edges, stepped corners, limited palette | Retro games and independent brands |
| Art Deco | Geometric ornament, elegant type, metallic accents | Events and hospitality |
| Hand-drawn | Ink lines, paper textures, personal annotations | Creative projects and notebooks |

Also accept an existing brand, a custom visual reference, plain high-contrast controls or a named system. A style choice does not require installing a particular library.

## Details to offer when relevant

- **Page structure** — Single scroll, editorial columns, product grid, modular bento tiles, list and detail, table, activity feed, timeline, Kanban board, calendar, chat, step-by-step form, or canvas with tool panels.
- **Navigation** — Top links, sidebar, bottom tabs, split view, breadcrumbs, command menu or contextual actions. Say how a sidebar or split view adapts on a phone and how selection is preserved.
- **Appearance** — Light, dark, system, or existing brand. Suggest a background, text, accent and feedback colors with readable contrast. Choose heading and body type, comfortable or compact spacing, icon style, corner shape, borders and depth. Keep meaning visible without color alone.
- **Content and motion** — User assets, photographs, illustrations, diagrams or type only. Ask about real copy, locale and formats when they affect the product. Offer still, subtle feedback, or expressive transitions with a reduced-motion alternative. Preserve legibility over imagery, glass and gradients.
- **Behavior** — Touch targets, tab order, focus return, loading feedback, retry, validation near the field, unsaved changes, error recovery and destructive-action safeguards as appropriate.

For example, translate “minimal, dark, phone-first tracker” into a clear total above recent entries, a prominent add action, aligned numbers on charcoal, and a single accent. Describe how the list and entry form behave on narrow screens. Ask separately whether entries persist.

## Official references when precision matters

Use [Android adaptive layouts](https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts) for changing screen widths, [Material 3](https://developer.android.com/develop/ui/compose/designsystems/material3) for Android components, [Apple's Liquid Glass overview](https://developer.apple.com/videos/play/wwdc2025/219/) for Apple materials, [Fluent 2](https://fluent2.microsoft.design/) or [Carbon](https://carbondesignsystem.com/) for product systems, and [GOV.UK patterns](https://design-system.service.gov.uk/patterns/) for service flows. For web accessibility, consult the [WCAG quick reference](https://www.w3.org/WAI/WCAG22/quickref/) and [WAI interaction patterns](https://www.w3.org/WAI/ARIA/apg/patterns/).
