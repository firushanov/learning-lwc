// Chapter 6 exercises — same patterns as listings/ch06.
// Account 360 itself stays one component; this is the side example.

import { LightningElement, api } from 'lwc';

// 1. Child public property, set from the parent as contact-id={selectedId}
export default class ContactDetail extends LightningElement {
    @api contactId;
}

// 2–3. In the list child, fire a lowercase event; in the parent, read event.detail.
//
// this.dispatchEvent(
//     new CustomEvent('contactselect', { detail: contact.Id })
// );
//
// handleSelect(event) {
//     this.selectedId = event.detail;
//     console.log('selected Id', event.detail);
// }
