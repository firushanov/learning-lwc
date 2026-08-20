// Chapter 12
// 2. Network tab (no code): DevTools → Network, filter by "ContactController"
//    or "getContacts", click the request, read the JSON response.
// 3. Trim the query to the fields the panel displays, and keep with sharing.
//    The finished controller already does both:
public with sharing class ContactController {
    @AuraEnabled(cacheable=true)
    public static List<Contact> getContacts(Id accountId) {
        return [SELECT Id, Name FROM Contact
                WHERE AccountId = :accountId];
    }
}
