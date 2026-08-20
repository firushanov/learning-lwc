async function loadContacts() {
    try {
        const contacts = await getContacts(); // calls Apex
        console.log(contacts);
    } catch (error) {
        console.error(error);
    }
}
