// Chapter 9 exercises
import { LightningElement } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class Account360 extends LightningElement {
    isLoading = false;

    handleSuccess() {
        this.dispatchEvent(new ShowToastEvent({
            title: 'Saved',
            message: 'Contact updated',
            variant: 'success'
        }));
    }

    handleError(event) {
        this.dispatchEvent(new ShowToastEvent({
            title: 'Save failed',
            message: event.detail.message,
            variant: 'error'
        }));
    }
}
