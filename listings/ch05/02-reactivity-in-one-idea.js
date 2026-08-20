import { LightningElement, track } from 'lwc';
 
export default class Account360 extends LightningElement {
    @track filters = { industry: '', minRevenue: 0 };
    // or, without @track: this.filters = { ...this.filters, industry: 'Tech' };
}
