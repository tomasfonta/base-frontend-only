---
name: tf-to-issues
description: Break a plan, spec, or PRD into independently-grabbable sub-issues nested under a parent issue on the project issue tracker using tracer-bullet vertical slices. Use when user wants to convert a plan into issues, create implementation tickets, or break down work into issues.
disable-model-invocation: true
---

# To Issues

Break a plan into independently-grabbable sub-issues using vertical slices (tracer bullets). Every slice is published as a **GitHub sub-issue nested under a parent issue** — never as a standalone top-level issue.

## Process

### 1. Gather context and identify the parent issue

Work from whatever is already in the conversation context. The user passes a parent issue reference (issue number, URL, or path) as an argument — fetch it from the issue tracker and read its full body and comments. This is the **parent issue**: every slice you create becomes a sub-issue of it.

If no parent issue reference is available (not passed as an argument and not clear from context), ask the user which issue the slices should be nested under before continuing. Do NOT fall back to creating standalone issues.

### 2. Explore the codebase (optional)

If you have not already explored the codebase, do so to understand the current state of the code. Issue titles and descriptions should use the project's domain glossary vocabulary, and respect ADRs in the area you're touching.

### 3. Draft vertical slices

Break the plan into **tracer bullet** issues. Each issue is a thin vertical slice that cuts through ALL integration layers end-to-end, NOT a horizontal slice of one layer.

Slices may be 'HITL' or 'AFK'. HITL slices require human interaction, such as an architectural decision or a design review. AFK slices can be implemented and merged without human interaction. Prefer AFK over HITL where possible.

<vertical-slice-rules>
- Each slice delivers a narrow but COMPLETE path through every layer (schema, API, UI, tests)
- A completed slice is demoable or verifiable on its own
- Prefer many thin slices over few thick ones
</vertical-slice-rules>

### 4. Quiz the user

Present the proposed breakdown as a numbered list. For each slice, show:

- **Title**: short descriptive name
- **Type**: HITL / AFK
- **Blocked by**: which other slices (if any) must complete first
- **User stories covered**: which user stories this addresses (if the source material has them)

Ask the user:

- Does the granularity feel right? (too coarse / too fine)
- Are the dependency relationships correct?
- Should any slices be merged or split further?
- Are the correct slices marked as HITL and AFK?

Iterate until the user approves the breakdown.

### 5. Publish the slices as sub-issues of the parent

For each approved slice, publish a new issue and then **nest it as a sub-issue of the parent issue**. Use the issue body template below. Prefix every issue title with `[ISSUE] ` (e.g. `[ISSUE] Auto-redirect de SplashScreen al menú`). These issues are considered ready for AFK agents, so publish them with the correct triage label unless instructed otherwise.

Publish issues in dependency order (blockers first) so you can reference real issue identifiers in the "Blocked by" field.

For each slice:

1. **Create the issue** with `gh issue create` (title, body, label).
2. **Attach it as a sub-issue of the parent.** GitHub sub-issues are managed via the REST API, which needs the child's integer database id (not its number, not its GraphQL node id):

   ```bash
   # Get the child issue's integer database id
   CHILD_ID=$(gh api repos/OWNER/REPO/issues/<child-number> --jq '.id')
   # Nest it under the parent
   gh api repos/OWNER/REPO/issues/<parent-number>/sub_issues \
     -X POST -F sub_issue_id="$CHILD_ID"
   ```

   If the sub-issues API call fails (e.g. the endpoint is unavailable or returns a permissions error), tell the user and stop — do not silently leave the issue un-nested.
3. **Add it to the GitHub project board** (Project #5: `https://github.com/users/tomasfonta/projects/5`) with `gh project item-add 5 --owner tomasfonta --url <issue-url>`. This requires the `gh` token to have the `project` scope — if a command fails with a missing-scopes error, tell the user to run `gh auth refresh -s project` and stop, do not silently skip adding the issue to the board.

<issue-template>
## Parent

A reference to the parent issue this slice is nested under (e.g. `#42`). Always present — every slice is a sub-issue.

## Type

Either `AFK` or `HITL` — must match what was approved in step 4. AFK agents only pick up `AFK` issues.

## What to build

A concise description of this vertical slice. Describe the end-to-end behavior, not layer-by-layer implementation.

Avoid specific file paths or code snippets — they go stale fast. Exception: if a prototype produced a snippet that encodes a decision more precisely than prose can (state machine, reducer, schema, type shape), inline it here and note briefly that it came from a prototype. Trim to the decision-rich parts — not a working demo, just the important bits.

## Acceptance criteria

- [ ] Criterion 1
- [ ] Criterion 2
- [ ] Criterion 3

## Blocked by

- A reference to the blocking ticket (if any)

Or "None - can start immediately" if no blockers.

</issue-template>

Do NOT close or modify any parent issue.