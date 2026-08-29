// in the child
this.dispatchEvent(
    new CustomEvent('contactselect', {
        detail: { contactId: contact.Id }
    })
);
