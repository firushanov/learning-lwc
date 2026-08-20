// Chapter 5 exercises
import { LightningElement, api } from 'lwc';

export default class Account360 extends LightningElement {
    @api recordId;

    accountName = 'Acme Corporation';
    searchTerm = '';

    contacts = [
        { Id: '1', Name: 'Ada Stone' },
        { Id: '2', Name: 'Ben Rivera' },
        { Id: '3', Name: 'Cleo Park' }
    ];

    get headerLabel() {
        return this.accountName
            ? `Account 360 — ${this.accountName}`
            : 'Account 360';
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
}
