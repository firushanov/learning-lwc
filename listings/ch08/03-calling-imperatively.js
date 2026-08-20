import getContacts from '@salesforce/apex/ContactController.getContacts';
 
async handleRefresh() {
    try {
        this.contacts = await getContacts({ accountId: this.recordId });
    } catch (error) {
        console.error(error);
    }
}
