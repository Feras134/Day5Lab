# Test data masking (Objective 5)

All records are fictitious. Run `npm run mask` to see before and after.

| Field | Technique | Before | After |
|---|---|---|---|
| name | Substitution | Ahmed Alqahtani | Customer-1 |
| nationalId | Character masking (keep last 3) | 1012345678 | *******678 |
| phone | Partial masking | +966501234567 | +966*******67 |
| email | Partial masking | ahmed@example.com | a***@example.com |

## PDPL reference
Saudi Arabia's Personal Data Protection Law (PDPL) is supervised by SDAIA and has
been enforceable since 14 September 2024. SDAIA's guideline on Personal Data
Destruction, Anonymisation and Pseudonymisation covers techniques such as masking.

Masking supports data minimisation and protection in test environments. It does not
by itself make data anonymous or a system PDPL compliant: partially masked values
may still identify a person, so real data still needs access controls and a lawful basis.
