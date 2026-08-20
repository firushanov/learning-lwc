@isTest
private class ContactControllerTest {
    @testSetup
    static void setup() {
        Account a = new Account(Name = 'Acme');
        insert a;
        insert new Contact(FirstName = 'Ada', LastName = 'Stone', AccountId = a.Id);
    }

    @isTest
    static void getContacts_returnsContactsForAccount() {
        Account a = [SELECT Id FROM Account WHERE Name = 'Acme' LIMIT 1];

        Test.startTest();
        List<Contact> result = ContactController.getContacts(a.Id);
        Test.stopTest();

        Assert.areEqual(1, result.size(), 'Expected one contact for the account');
        Assert.areEqual('Ada Stone', result[0].Name, 'Unexpected contact returned');
    }

    @isTest
    static void getContacts_returnsEmptyForAccountWithNoContacts() {
        Account empty = new Account(Name = 'No Contacts');
        insert empty;

        Test.startTest();
        List<Contact> result = ContactController.getContacts(empty.Id);
        Test.stopTest();

        Assert.isTrue(result.isEmpty(), 'Expected no contacts');
    }
}
