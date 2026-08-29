# Chapter 3 exercises

1. **Create a component named `account360` in VS Code and deploy it to your org.**

   Command Palette → **SFDX: Create Lightning Web Component** → name it `account360`  
   (or right-click `force-app/main/default/lwc` and choose the same command).

   CLI equivalent:

   ```bash
   sf lightning generate component --name account360 --type lwc
   sf project deploy start
   ```

   Confirm `isExposed` is `true`, `lightning__RecordPage` is listed, and `<masterLabel>Account 360</masterLabel>` is in `account360.js-meta.xml` (Chapter 3 listing 04). That label is what App Builder shows under *Custom*.

2. **Add it to an Account record page and confirm the card appears.**

   Open an Account → gear → **Edit Page**. In App Builder, find **Account 360** under *Custom* (the folder is still `account360`). Drag it onto the page, **Save**, **Activate** (org default in a Developer org). The card title is **Account 360**.

3. **Change the card title in the HTML, redeploy, and refresh to see the change.**

   Edit `account360.html`, change `title="Account 360"` to something else, deploy again (`sf project deploy start` or **SFDX: Deploy This Source to Org**), then refresh the record page. Change it back before Chapter 4 if you are coding along — later listings expect `Account 360`.
