@wire(getContacts, { accountId: '$recordId' })
wiredContacts({ data, error }) {
    if (data) { this.contacts = data; }
    else if (error) { this.error = error; }
}
