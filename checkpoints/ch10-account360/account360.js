import { LightningElement, api, wire } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
import { getRecord, getFieldValue } from 'lightning/uiRecordApi';
import { refreshApex } from '@salesforce/apex';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import NAME_FIELD from '@salesforce/schema/Account.Name';
import getContacts from '@salesforce/apex/ContactController.getContacts';

export default class Account360 extends NavigationMixin(LightningElement) {
    @api recordId;
    @api maxContacts;
    searchTerm = '';

    @wire(getRecord, { recordId: '$recordId', fields: [NAME_FIELD] })
    account;

    @wire(getContacts, { accountId: '$recordId' })
    wiredContacts;

    get name() {
        return getFieldValue(this.account?.data, NAME_FIELD);
    }

    get headerLabel() {
        return this.name ? `Account 360 — ${this.name}` : 'Account 360';
    }

    get contacts() {
        return this.wiredContacts?.data ?? [];
    }

    get filteredContacts() {
        const term = this.searchTerm.toLowerCase();
        const matches = this.contacts.filter(contact =>
            contact.Name.toLowerCase().includes(term)
        );
        // slice: keep only the first maxContacts items
        return this.maxContacts ? matches.slice(0, this.maxContacts) : matches;
    }

    get hasContacts() {
        return this.filteredContacts.length > 0;
    }

    get isLoading() {
        return !this.wiredContacts?.data && !this.wiredContacts?.error;
    }

    handleSearchChange(event) {
        this.searchTerm = event.target.value;
    }

    handleRefresh() {
        return refreshApex(this.wiredContacts);
    }

    handleSuccess() {
        this.dispatchEvent(new ShowToastEvent({
            title: 'Saved',
            message: 'Account updated',
            variant: 'success'
        }));
    }

    handleContactOpen(event) {
        this[NavigationMixin.Navigate]({
            type: 'standard__recordPage',
            attributes: {
                recordId: event.target.dataset.id,
                objectApiName: 'Contact',
                actionName: 'view'
            }
        });
    }
}
