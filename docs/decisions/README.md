# Decisions

One file per decision about the product or the codebase, so later readers (and agents) know why things are the way they are.

- Name files `NNNN-short-kebab-title.md`, numbered in order, for example `0002-use-stripe-for-billing.md`.
- Never rewrite an accepted decision. Write a new one and mark the old one `Superseded by NNNN`.

## Template

```md
# NNNN: Title

- **Status:** Proposed | Accepted | Superseded by NNNN
- **Date:** YYYY-MM-DD

## Context

What problem or requirement led to this decision?

## Decision

What did we decide?

## Alternatives considered

What else did we look at, and why did we not choose it?

## Consequences

What gets easier or harder? What follow-up work does it create?
```
