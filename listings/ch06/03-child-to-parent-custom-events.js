// in the child
this.dispatchEvent(
    new CustomEvent('contactselect', { detail: contact.Id })
);
