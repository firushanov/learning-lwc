// Chapter 4 exercises — same code as the Chapter 4 checkpoint.
import { LightningElement } from 'lwc';

export default class Account360 extends LightningElement {
    accountName = 'Acme Corporation';
    industry = 'Technology';
    annualRevenue = 5000000;

    contacts = [
        { Id: '1', Name: 'Ada Stone' },
        { Id: '2', Name: 'Ben Rivera' },
        { Id: '3', Name: 'Cleo Park' }
    ];

    get hasContacts() {
        return this.contacts.length > 0;
    }
}
