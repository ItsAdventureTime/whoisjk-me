# AI Engineering Handoff

Schema: `6.0`

This file contains the dynamic state of the coordinated AI engineering
workflow.

It is NOT a running session log.

FRONTIER and IMPLEMENTER are roles, not specific models or products.

---

# Operator Control

- Active task: `NONE`
- Contract revision: `NONE`
- Status: `IDLE`
- Next role: `NONE`
- Next phase: `NONE`
- Human action: `None. Start a new task when you want one.`
- Completion state: `NONE`
- Human validation required: `NO`
- Last verified branch: `main`
- Last verified HEAD: `307a0616d15b55d3cda5454eb3d0258dffb1c508`

> HUMAN:
>
> Read this section first.
>
> Follow `Human action`.
>
> Do not infer the next phase from chat history.
>
> The contact form from `T-003` was removed on 2026-12-26, along with its
> endpoint, Turnstile, and the email binding. Do not restore it from an old
> contract. The current site is described in `README.md`, `PRODUCT.md`, and
> `DESIGN.md`.

---

# State Definitions

## `IDLE`

No active engineering task exists.

A HUMAN may start a task using the NEW TASK launcher.

---

## `NEEDS_FRONTIER`

FRONTIER must perform planning, diagnosis, re-planning, feedback
triage, or another documented high-level decision.

---

## `READY_FOR_IMPLEMENTER`

A bounded Implementation Contract exists.

IMPLEMENTER acts next.

---

## `READY_FOR_FRONTIER_REVIEW`

IMPLEMENTER completed its bounded work and required implementer-side
verification.

FRONTIER performs independent review next.

---

## `CHANGES_REQUESTED`

FRONTIER identified concrete implementation deficiencies.

IMPLEMENTER corrects them next.

---

## `READY_FOR_HUMAN_VALIDATION`

FRONTIER accepted the technical implementation, but real-world HUMAN
validation is required.

---

## `BLOCKED`

Progress requires a specific unresolved decision, dependency,
credential, infrastructure condition, or external fact.

The exact next role and human action must be documented.

---

## `DONE`

All applicable completion gates passed.

No further work is required for this task.

---

## `SUPERSEDED`

The task was explicitly replaced.

No further work should occur on it.

---

# Normal State Flow

`IDLE`

-> NEW TASK

-> FRONTIER

-> `READY_FOR_IMPLEMENTER`

-> IMPLEMENTER

-> `READY_FOR_FRONTIER_REVIEW`

-> FRONTIER

-> `READY_FOR_HUMAN_VALIDATION` when applicable

-> HUMAN

-> FRONTIER

-> `DONE`

If HUMAN validation is explicitly not required:

`READY_FOR_FRONTIER_REVIEW`

-> FRONTIER

-> `DONE`

---

# Correction Flow

`READY_FOR_FRONTIER_REVIEW`

-> FRONTIER

-> `CHANGES_REQUESTED`

-> IMPLEMENTER

-> `READY_FOR_FRONTIER_REVIEW`

---

# Active Task

No active task.

---

# Human Context

None.

---

# Scope

None.

---

# Confirmed Evidence

None.

---

# Frontier Decision

None.

---

# Implementation Contract

None.

---

# Acceptance Criteria

None.

---

# Required Verification

None.

---

# Implementation Result

None.

---

# Frontier Review

None.

---

# Human Validation

None.

---

# Human Feedback

None.

---

# Blocker

None.

---

# Next Action

Wait for a new task from the HUMAN.

---

# Completion Gate

Not applicable while the state is `IDLE`.

---

# Completed Tasks

Keep only compact historical references.

Format:

`T-###` - short title - `DONE` - final commit/hash if available

- `T-001` - Migrate site domain, Cloudflare Worker, Git remote, and Turnstile to whoisjk.me - `SUPERSEDED` by `T-002`
- `T-002` - Configure Cloudflare Workers Builds via GitHub integration - `DONE` - `231034f`
- `T-003` - Migrate contact delivery to Cloudflare Email Service and externalize Turnstile keys to Cloudflare Workers dashboard - `DONE` - `307a061`

Detailed history belongs in Git rather than this document. The full `T-003`
contract is in `307a061`.

---

# Document Integrity Rules

1. This is a handoff artifact, not a session diary.

2. Do not update it:
   - merely because work started;
   - after each tool call;
   - after every edit;
   - after every test;
   - merely to say work continues.

3. Normal maximum:
   one handoff write per agent invocation.

4. Preserve useful evidence from previous roles.

5. Do not erase correct implementation evidence merely because another
   revision is required.

6. Source code, Git, tests, runtime behavior, and authoritative
   documentation remain the technical sources of truth.

7. Exactly one `Next role` must be identified.

8. Every handoff must leave these accurate:
   - Status;
   - Next role;
   - Next phase;
   - Human action;
   - Completion state;
   - Next Action.

9. Static Phase manuals must not be modified during normal engineering
   work.

10. If repository evidence conflicts with this file, correct this file
    at the next legitimate handoff boundary.
