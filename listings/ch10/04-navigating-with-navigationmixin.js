import { NavigationMixin } from 'lightning/navigation';
 
export default class Account360 extends NavigationMixin(LightningElement) {
 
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
