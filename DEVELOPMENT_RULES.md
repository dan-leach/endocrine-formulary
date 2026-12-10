# Development rules

Rules that every change to this project must follow. Read these before adding features. Add new rules at the end, with the date and the reason.

---

## Rule 1: All clinical content is static. No dose calculators.

**Decided:** 10 December 2026

### The rule

The formulary publishes fixed reference content only. The site must not take in information about a patient and produce a result from it.

**Not allowed**

- Dose calculators, including weight-based (mg/kg) and body surface area (mg/m²) dosing
- BSA, BMI, height-velocity, fluid or infusion-rate calculators
- Any form field that takes patient details such as weight, height, age, sex or blood results
- Content that changes based on patient details, for example "your dose is…" or doses filtered by a weight that the user typed in
- Decision support logic, risk scores, alerts or recommendations about an individual patient

**Allowed**

- Searching, filtering and browsing monographs (by name, category or indication)
- Showing and hiding static content (contents lists, expandable sections, tabs)
- Static dose tables that give doses per kg or per m², for a clinician to work out themselves
- Static worked examples, clearly labelled as examples
- CMS features for editors: writing, reviewing, approving and publishing content

### Why

Software that performs calculations on patient data to inform treatment is likely to be regulated as a medical device (software as a medical device) by the MHRA in the UK. That brings requirements such as conformity assessment, a clinical safety case and post-market surveillance. Static reference information, like a printed formulary, generally does not.

Keeping the site static keeps it outside medical device regulation and keeps the clinical responsibility for calculating a dose with the prescriber.

### History

The first proof of concept included a weight and BSA dose calculator on monograph pages. It was removed on 10 December 2026 when this rule was adopted.

### Changing this rule

Do not relax this rule without a documented decision from the project's clinical safety and regulatory leads. Changing it would probably require medical device registration and clinical safety work under DCB0129 and DCB0160.
