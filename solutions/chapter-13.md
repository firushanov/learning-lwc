# Chapter 13 exercises

1. **Deploy Account 360 to a Developer or sandbox org.**

   ```bash
   sf org login web --alias learning-lwc --set-default
   sf project deploy start --source-dir force-app
   sf apex run test --result-format human --wait 10
   ```

   Production deploys also run Apex tests and they must pass — `ContactControllerTest.cls` is in `force-app` for that reason (it is not printed in the book).

2. **Add it to a record page and confirm everything works end to end.**

   Setup → Object Manager → Account → Lightning Record Pages → Edit. Drag **Account 360** from *Custom* onto the page, Save, Activate. Open an Account that has contacts: you should see the name in the card title, the industry/revenue form, a searchable contact list, navigation on each name, and a Refresh button.

3. **Make one improvement, redeploy, and verify the change.**

   Pick something small: a default for `maxContacts`, an extra toast, or Chapter 6’s optional split into `ContactList` / `ContactDetail`. Deploy, refresh, confirm. The Chapter 10 checkpoint in `force-app/` is the baseline to diff against.
