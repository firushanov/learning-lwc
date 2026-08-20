// Chapter 11 exercises — runnable Jest tests for the finished Account 360.
// Account 360 loads contacts with @wire, so these tests emit through the Apex
// test wire adapter. Listing ch11/03 shows mockResolvedValue for an *imperative*
// Apex call (when you invoke the imported function yourself).
import { createElement } from 'lwc';
import Account360 from 'c/account360';
import { getRecord } from 'lightning/uiRecordApi';
import getContacts from '@salesforce/apex/ContactController.getContacts';

jest.mock(
    '@salesforce/apex/ContactController.getContacts',
    () => {
        const { createApexTestWireAdapter } = require('@salesforce/sfdx-lwc-jest');
        return { default: createApexTestWireAdapter(jest.fn()) };
    },
    { virtual: true }
);

afterEach(() => {
    while (document.body.firstChild) {
        document.body.removeChild(document.body.firstChild);
    }
});

// 1. Render the panel and check the card title.
it('shows the card title', () => {
    const el = createElement('c-account360', { is: Account360 });
    document.body.appendChild(el);
    const card = el.shadowRoot.querySelector('lightning-card');
    expect(card.title).toBe('Account 360');
});

// 2. Set a property and assert the rendered text updates.
it('puts the account name in the title after the wire emits', async () => {
    const el = createElement('c-account360', { is: Account360 });
    document.body.appendChild(el);

    getRecord.emit({ fields: { Name: { value: 'Acme' } } });
    await Promise.resolve();

    const card = el.shadowRoot.querySelector('lightning-card');
    expect(card.title).toBe('Account 360 — Acme');
});

// 3. Mock the contacts wire and assert the list renders the right number of rows.
it('renders a row per contact the wire emits', async () => {
    const el = createElement('c-account360', { is: Account360 });
    document.body.appendChild(el);

    getContacts.emit([
        { Id: '1', Name: 'Ada Stone' },
        { Id: '2', Name: 'Ben Rivera' }
    ]);
    await Promise.resolve();

    const rows = el.shadowRoot.querySelectorAll('li');
    expect(rows.length).toBe(2);
});
