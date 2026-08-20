import { LightningElement, api, wire } from 'lwc';
import { getRecord, getFieldValue } from 'lightning/uiRecordApi';
import { refreshApex } from '@salesforce/apex';
import NAME_FIELD from '@salesforce/schema/Account.Name';
import INDUSTRY_FIELD from '@salesforce/schema/Account.Industry';
import REVENUE_FIELD from '@salesforce/schema/Account.AnnualRevenue';
import getContacts from '@salesforce/apex/ContactController.getContacts';

export default class Account360 extends LightningElement {
    @api recordId;
    searchTerm = '';

    @wire(getRecord, { recordId: '$recordId',
                       fields: [NAME_FIELD, INDUSTRY_FIELD, REVENUE_FIELD] })
    account;

    @wire(getContacts, { accountId: '$recordId' })
    wiredContacts;

    get name() {
        return getFieldValue(this.account?.data, NAME_FIELD);
    }

    get industry() {
        return getFieldValue(this.account?.data, INDUSTRY_FIELD);
    }

    get annualRevenue() {
        return getFieldValue(this.account?.data, REVENUE_FIELD);
    }

    get headerLabel() {
        return this.name ? `Account 360 — ${this.name}` : 'Account 360';
    }

    get contacts() {
        return this.wiredContacts?.data ?? [];
    }

    get filteredContacts() {
        const term = this.searchTerm.toLowerCase();
        return this.contacts.filter(contact =>
            contact.Name.toLowerCase().includes(term)
        );
    }

    get hasContacts() {
        return this.filteredContacts.length > 0;
    }

    handleSearchChange(event) {
        this.searchTerm = event.target.value;
    }

    handleRefresh() {
        return refreshApex(this.wiredContacts);
    }
}
