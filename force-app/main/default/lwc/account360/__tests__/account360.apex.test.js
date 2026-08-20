import { createElement } from 'lwc';
import Account360 from 'c/account360';
import getContacts from '@salesforce/apex/ContactController.getContacts';

// Account 360 loads contacts with @wire, so this test uses the Apex test wire
// adapter and emit(). Chapter 11 listing 03 shows mockResolvedValue for when
// you call the imported Apex function yourself (imperative).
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

it('renders the contacts the wire emits', async () => {
    const el = createElement('c-account360', { is: Account360 });
    document.body.appendChild(el);

    getContacts.emit([{ Id: '1', Name: 'Ada Stone' }]);
    await Promise.resolve();

    const rows = el.shadowRoot.querySelectorAll('li');
    expect(rows.length).toBe(1);
});
