# ch11 — Testing with Jest

Every code listing from this chapter, in order.

| File | Section |
|---|---|
| `01-the-shape-of-a-test.js` | The shape of a test |
| `02-running-tests.sh` | Running tests |
| `03-mocking-data.js` | Mocking data — imperative Apex (`mockResolvedValue`) |
| `04-mocking-data.js` | Mocking data — LDS `@wire` (`getRecord.emit`) |

Listing 03 is the pattern for **calling** an imported Apex function. Account 360
loads contacts with `@wire(getContacts, …)`, so the tests in `force-app/` and
`solutions/chapter-11.test.js` mock that adapter with
`createApexTestWireAdapter` and `emit()` instead. Listing 04 is the LDS wire
`emit()` example from the same section.
