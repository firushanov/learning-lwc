// subscriber
import { subscribe, unsubscribe, MessageContext } from 'lightning/messageService';
import SELECTED from '@salesforce/messageChannel/ContactSelected__c';
 
@wire(MessageContext) messageContext;
 
connectedCallback() {
    this.subscription = subscribe(this.messageContext, SELECTED,
        (message) => { this.contactId = message.contactId; });
}

disconnectedCallback() {
    unsubscribe(this.subscription);
}
