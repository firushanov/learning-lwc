import { LightningElement, api } from 'lwc';
 
export default class Account360 extends LightningElement {
    @api recordId;       // set to the current record's Id
    @api objectApiName;  // e.g., 'Account'
}
