import { refreshApex } from '@salesforce/apex';
 
@wire(getContacts, { accountId: '$recordId' })
wiredContacts;   // keep the whole wired result
 
handleRefresh() {
    return refreshApex(this.wiredContacts);
}
