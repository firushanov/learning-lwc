# Learning LWC — Companion Code

Every code listing and exercise solution from **Learning LWC** by Firus Hanov.

Clone it, run it, and compare it against your own work. The finished component —
**Account 360** — is a real, deployable Salesforce project. Everything else in here
exists so you can check yourself at any point in the book.

---

## What you need

| | |
|---|---|
| A Salesforce org | A free [Developer Edition org](https://developer.salesforce.com/signup) is all you need |
| Salesforce CLI | [Install the `sf` CLI](https://developer.salesforce.com/tools/salesforcecli) |
| VS Code | Plus the **Salesforce Extension Pack** |
| Node.js 18+ | Only if you want to run the Jest tests |

---

## Quick start

```bash
# 1. Clone
git clone https://github.com/firushanov/learning-lwc.git learning-lwc
cd learning-lwc

# 2. Connect your org (opens a browser to log in)
sf org login web --alias learning-lwc --set-default

# 3. Deploy everything
sf project deploy start --source-dir force-app

# 4. Run the Apex tests
sf apex run test --result-format human --wait 10
```

Then add the component to a page: **Setup → Object Manager → Account → Lightning Record
Pages**, open a page in the Lightning App Builder, and drag **Account 360** from the
*Custom* palette onto it. Save, activate, and open any Account record.

To run the Jest tests:

```bash
npm install
npm run test:unit
```

---

## What's in here

```
force-app/main/default/
  lwc/account360/          the finished component (Chapter 10, feature-complete)
    account360.html
    account360.js
    account360.js-meta.xml
    __tests__/             Jest tests from Chapters 11 and 13
  classes/
    ContactController.cls      the Apex the component calls
    ContactControllerTest.cls  see the note below

checkpoints/               Account 360 at the end of each milestone chapter
listings/                  every code listing in the book, chapter by chapter
solutions/                 complete answers for every chapter's exercises
```

### `listings/`

One file per code listing, numbered in the order they appear in the chapter. Each
chapter folder has a `README.md` mapping files to the section they came from.

| Chapter | Topic |
|---|---|
| `ch01` | Why LWC — conceptual; no code listings in the manuscript |
| `ch02` | JavaScript for LWC |
| `ch03` | Your first component |
| `ch04` | Templates and data binding |
| `ch05` | Reactivity and state |
| `ch06` | Component communication |
| `ch07` | Lightning Data Service |
| `ch08` | Calling Apex |
| `ch09` | Forms, validation and feedback |
| `ch10` | Configuration and navigation |
| `ch11` | Testing with Jest |
| `ch12` | Debugging and performance — one listing in the manuscript |
| `ch13` | Deployment and DevOps |

### `checkpoints/`

Stuck? Compare against the nearest checkpoint.

| Folder | Chapter | State |
|---|---|---|
| `ch04-account360/` | 4 | Renders a name and a hard-coded contact list |
| `ch08-account360/` | 8 | Wired to LDS + Apex, with `refreshApex` |
| `ch10-account360/` | 10 | Feature-complete — the version in `force-app/` |

---

## Two notes on completeness

**`ContactControllerTest.cls` is not printed in the book.** Chapter 13 explains that a
production deploy runs your Apex tests and they must pass — so the repo needs a test
class or it won't deploy. This one is minimal and standard; treat it as a starting
point and extend it as you go.

**Jest vs the Chapter 11 listings.** Listing `ch11/03` mocks an *imperative* Apex
call with `mockResolvedValue`. Account 360 loads contacts with `@wire`, so the
runnable tests in `force-app/` (and `solutions/chapter-11.test.js`) use
`createApexTestWireAdapter` and `emit()`. Listing `ch11/04` is the LDS
`getRecord.emit()` example. Both patterns are in the book; only the wire adapter
matches this component.

---

## License

Code from *Learning LWC* by Firus Hanov. Use it freely in your own orgs and projects.
