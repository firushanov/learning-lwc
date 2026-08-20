// Chapter 8 exercises 2–3 — wire getContacts and refresh with refreshApex.
// Exercise 1 is ContactController.getContacts in chapter-8.cls.
import { LightningElement, api, wire } from 'lwc';
import { refreshApex } from '@salesforce/apex';
import getContacts from '@salesforce/apex/ContactController.getContacts';

export default class Account360 extends LightningElement {
    @api recordId;

    @wire(getContacts, { accountId: '$recordId' })
    wiredContacts;   // keep the whole wired result for refreshApex

    get contacts() {
        return this.wiredContacts?.data ?? [];
    }

    handleRefresh() {
        return refreshApex(this.wiredContacts);
    }
}
