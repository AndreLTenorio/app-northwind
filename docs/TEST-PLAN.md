# Northwind QA Lab
Training environment: https://northwind-test-platform.vercel.app/ (QA Automation Shop).

## Scope
Consumer sign-in, read-only catalog, search positive/negative, pagination, sign-out and buttons restricted in the UI. No writes to products, no payment, no order or account creation. The page states that the database is shared and resets daily; use a public demo consumer and dynamically observed records. Avoid parallel requests; one worker, no automatic retries.

## Traceability
| ID | Risk | Expected observation | AI source |
|---|---|---|---|
| NW-01 | Unauthorized edit / authentication | Catalog visible; consumer role and administrative buttons disabled | AI-01, AI-09 |
| NW-02 | False search matches | All visible names match existing product search | AI-02 |
| NW-03 | Misleading empty search | Empty state, then restore list upon clearing | AI-03 |
| NW-04 | Pagination wrong | Page indicator and first row change; return to page one | AI-04 |
| NW-05 | Session left open | Login shown, no catalog table | AI-05 |

## Observed during exploratory check (31 Dec 2026)
Consumer login succeeded and all three administrative controls were disabled. Search using a product visible in the shared data narrowed to a matching result; a synthetic unmatched query produced an empty state. Clearing restored the list; Next displayed page two with different IDs. Logout showed login. These observations were obtained with AI-assisted browser exploration; exact shared product IDs are not asserted as permanent.
Potential UX issue: consumer sees the subtitle "Lista de Produtos (Admin View)" despite consumer role. It may be misleading; expected copy must be confirmed, so it is logged as a candidate finding, not a validated authorization defect. No security claim based on disabled buttons.

## Exit criteria
All applicable automated scenarios pass, failures investigated rather than hidden, report retained. Re-run only after reviewing test environment instability. Verify access control at API level in a later authorized exercise.
