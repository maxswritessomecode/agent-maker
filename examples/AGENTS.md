# Release checks for the small business workshops

Applies to `customer-reply` and `small-business-ai-lab`. Keep the workflow in the [workshop README](small-business-ai-lab/README.md#review-a-release) current.

- Start with a real decision an owner can explain in one sentence. Show what changed, what the owner can try, how to check it against a record and what to say or do next. Explain unfamiliar features when they are first needed. Let a reader learn without signing in. Use fictional records and show what the person must still confirm.
- Capture the existing flow before editing. On the integrated build, inspect screenshots again at phone and desktop sizes. Exercise every control, including wrong choices, edits, resets, downloads, keyboard, long content and missing permissions. Read the actual result. Check that focus, the relevant evidence and the next step are visible. A green build cannot judge this.
- Run the checks in the README. Fix each finding at the source, add a reproducible check where practical, and repeat the affected path at the failing size and one neighboring size. Run the integrated flow again after shared styling or navigation changes. Keep screenshots outside the published directory.
- After any authorized release, verify the public version and the downloaded copy. Record the failures, fixes, evidence and limitations. Distinguish browser checks from a trial with an owner. Never contact a business or send practice data to another service as part of UI testing.
