// Chapter 10 exercises 2 and 4 — @api maxContacts and NavigationMixin.
import { LightningElement, api } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';

export default class Account360 extends NavigationMixin(LightningElement) {
    @api maxContacts;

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
