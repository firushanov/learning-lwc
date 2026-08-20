searchTerm = '';
 
handleSearchChange(event) {
    this.searchTerm = event.target.value;
}
 
get filteredContacts() {
    const term = this.searchTerm.toLowerCase();
    return this.contacts.filter(contact =>
        contact.Name.toLowerCase().includes(term)
    );
}
