# Exercise solutions

Complete answers for every chapter’s closing exercises. Appendix E of the book
prints only the trickier translations and getters (Chapters 2, 4, 5, 8, 9);
this folder is the full set the book points to.

Observational exercises (open App Builder, watch the Network tab, deploy) are
answered in Markdown. Code exercises are copy-pasteable snippets in the same
style as `listings/`.

| File | Chapter | What it covers |
|---|---|---|
| `chapter-1.md` | 1 | App Builder, the one-sentence feature, LWC vs Apex |
| `chapter-2.js` | 2 | Template literals, `filter`/`map`, `===` vs `==` |
| `chapter-3.md` | 3 | Create, deploy, place, then change the card title |
| `chapter-4.js` + `.html` | 4 | Industry, revenue, `hasContacts`, `for:each` (the Ch4 checkpoint) |
| `chapter-5.js` + `.html` | 5 | `headerLabel`, `@api recordId`, live search |
| `chapter-6.js` + `.html` | 6 | `@api` down, `contactselect` up (side example) |
| `chapter-7.js` + `.html` | 7 | `getRecord` for Name/Industry, `lightning-record-form` |
| `chapter-8.cls` + `.js` | 8 | Cacheable `getContacts`, `@wire`, `refreshApex` |
| `chapter-9.js` + `.html` | 9 | Contact `record-edit-form`, toasts, spinner |
| `chapter-10.js` + `.html` + `.js-meta.xml` | 10 | Targets, `maxContacts`, FlowScreen, `NavigationMixin` |
| `chapter-11.test.js` | 11 | Card title, wire-emitted name, contact rows |
| `chapter-12.html` + `.js` + `.cls` | 12 | `lwc:if` guard, Network tab, trimmed `with sharing` query |
| `chapter-13.md` | 13 | Deploy, place on a record page, one improvement |

The Chapter 10 / 11 Jest files in `force-app/` are the same ideas running
against the finished component. Chapter 11 listing 03 (`mockResolvedValue`) is
the *imperative* Apex mock; Account 360 wires `getContacts`, so the runnable
tests use `createApexTestWireAdapter` and `emit()`.
