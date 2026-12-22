# Which jobs are worth trying with ChatGPT?

[Try all three cases](https://ai-with-martin.vercel.app/#cases) · [Six exercises and reusable prompts](site/practice.txt)

We looked for jobs where a worker has to compare conflicting messages before making a decision. A useful exercise needs a real workflow, an existing tool to compare against and a way to check the answer without trusting the model.

This is desk research from December 22, 2026. Shop policies describe procedures. Vendor pages describe available capabilities. Neither measures how much time a shop spends on an issue or how often it occurs. The examples below are fictional. We have no pilot customers, adoption figures or measured savings for these lessons.

## Three jobs that leave a written record

**Bakery production.** [Mille-Feuille in New York](https://www.millefeuille-nyc.com/wholesale) lets wholesale customers adjust recurring orders. [Eli’s Bread](https://www.elisbreadnyc.com/how-to-faq) distinguishes individual items from products sold by the dozen. [FlexiBake](https://support.flexibake.com/knowledge-base/set-up-the-schedule-production-bakers-sheet) already generates production sheets. The question for a pilot is whether an opener can reconcile changes outside the order system before committing a truck. The two departure times, tray counts and cooling allowance in the exercise are fictional planning inputs. A real test needs the bakery’s own equipment, dough readiness, staffing and loading constraints.

**Contractor billing.** [Procore’s ticket workflow](https://support.procore.com/products/online/user-guide/project-level/tm-tickets/tutorials/create-a-tm-ticket) captures labor, materials and field signatures. Test whether a reviewer can identify one ticket sent twice and tie each price back to an approval. The signed-price rule belongs to this fictional shop. Use the project’s actual requirements for real work.

**Wedding flowers.** [Mayesh](https://help.mayesh.com/how-many-stems-come-in-a-bunch) explains how bunch sizes vary. [Curate](https://help.curate.co/en/articles/7903210-components) supports purchase units and recipes. Compare the signed event order to the latest messages before changing purchasing quantities. Test whether the staff member can distinguish a reserve shortage from a design shortage, and whether they keep an unapproved color change separate.

For each trial, hide the answer. Give two people equivalent records and switch methods for a fresh example. Record total time through final checking, omissions, invented approvals and whether the recipient needed a follow-up call. Keep the existing tool if it already handles the job reliably.

## 1. Which painting quote covers the revised job?

**Best first test for a small contractor who compares emailed quotes.** A [South Carolina procurement review, page 2](https://procurement.sc.gov/files/cpo/2018-169.pdf#page=2) records how a low painting bidder omitted windows, doors and trim. In a [Simsbury library addendum, page 2](https://www.simsbury-ct.gov/DocumentCenter/View/1907/Addendum-1---Painting-Improvements-at-Simsbury-Public-Library#page=2), the owner specified that the metal jamb should be painted while the elevator door should stay untouched. Both are public projects. They illustrate a specific mismatch. Its prevalence among small contractors is unknown.

[BuildingConnected Pro](https://www.autodesk.com/products/building-connected-pro/overview) compares bids side by side. [Mirage Metrics](https://miragemetrics.com/construction/bid-leveling) advertises extraction and checks against scope. Use those features if they already work. Our narrower question is whether a contractor with two informal quotes and a late revision can draft the right clarification more quickly.

[Change the rate unit](https://ai-with-martin.vercel.app/case.html?job=paint). Two extra frames cost an estimated $240 at $120 per frame. At $120 per hour, the adjusted price is unknown. Ask for a revised total and explicit confirmation of the panels. Never use this lesson to award a job.

## 2. Which customer changes did the bakery accept?

[Les Gateaux de Marie](https://lesgateauxdemarie.com/custom-order/) asks that staff confirm order changes. [AnnTremet](https://www.anntremet.com/faq) takes custom inquiries separately and may charge for design changes. An email can therefore contain requests that still need a decision.

[Toast Catering & Events](https://pos.toasttab.com/products/catering-and-events) supports email conversations, quotes, kitchen routing and prep lists. [DoughOps](https://doughops.com/features/custom-orders) advertises revision history and locked designs. A second set of orders in chat would add a reconciliation task. Keep the original ticket exercise as a training warm-up.

[Remove a spelling confirmation](https://ai-with-martin.vercel.app/case.html?job=cake). Try this only if messages arrive outside the order record. Check whether the assistant distinguishes a partial approval, a withdrawn request and a pending change. Have staff reconcile the original ticket before lettering.

## 3. Does the shirt proof match the accepted changes?

[Beezer Printing](https://www.beezerprinting.com/orderinginfo) includes sizes and placement in proof review. [Brooklyn Embroidery & Printing](https://bemb.deco-apparel.com/page/policies) distinguishes a change request from written acceptance. [Printavo](https://support.printavo.com/hc/en-us/articles/46723925107611-Requesting-Approval) can collect separate quote and artwork approvals.

[Switch to a corrected proof](https://ai-with-martin.vercel.app/case.html?job=shirts). Both proofs total 48. Only one reflects the agreed move of four mediums to large. Check for the size change before requesting sign-off. The requested sponsor logo has no approval. Use a spreadsheet for two clean lists. This text exercise cannot verify the physical artwork, print color or placement on a garment.

## Ideas we deferred

- **Routine invoice alerts.** [xtraCHEF by Toast](https://pos.toasttab.com/partners/directory/xtrachef) already offers alerts for vendor price variances. First ask whether the shop has enabled the feature.
- **Web studio scope checks.** [Boundr](https://boundr.io/) markets an email-based scope tool. A vendor pitch alone cannot establish whether an agency needs a separate prompt. Revisit after seeing an actual review process.

## Test with an owner before recommending a rollout

1. Ask the owner to describe the last time this happened and show the existing process with invented details. If the software already handles it reliably, stop.
2. Choose ten past jobs the owner is authorized to use. Redact identifying and confidential details. Include at least two jobs with no discrepancy. Have someone record the expected answers in advance. Keep those answers out of the prompt.
3. Compare the usual method with an assisted review. Use two reviewers if possible and alternate which reviewer uses which method across jobs. Avoid having one person review the same job twice. Count preparation, checking and corrections as time worked.
4. Record each result below. A missed material change, a fabricated approval or an invented price is a reason to stop and revise. If the median time including review does not improve, keep the current process.
5. Treat a successful small trial as a reason to test more examples. Keep final sign-off with the person responsible. Do not automate purchases, production, payments or outgoing messages.

| Job code | Method | Setup + review minutes | Missed change | Invented approval or price | False alarm | Owner correction |
| --- | --- | --- | --- | --- | --- | --- |
| | | | | | | |
