import { ShowToastEvent } from 'lightning/platformShowToastEvent';
 
this.dispatchEvent(new ShowToastEvent({
    title: 'Saved',
    message: 'Contact updated',
    variant: 'success'
}));
