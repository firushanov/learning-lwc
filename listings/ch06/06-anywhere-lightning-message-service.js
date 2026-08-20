// publisher
import { publish, MessageContext } from 'lightning/messageService';
import SELECTED from '@salesforce/messageChannel/ContactSelected__c';
 
@wire(MessageContext) messageContext;
 
handleSelect(contactId) {
    publish(this.messageContext, SELECTED, { contactId });
}
