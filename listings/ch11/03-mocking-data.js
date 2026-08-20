import getContacts from '@salesforce/apex/ContactController.getContacts';
jest.mock(
    '@salesforce/apex/ContactController.getContacts',
    () => ({ default: jest.fn() }),
    { virtual: true }
);
 
it('renders the contacts it loads', async () => {
    getContacts.mockResolvedValue([{ Id: '1', Name: 'Ada Stone' }]);
    const el = createElement('c-account360', { is: Account360 });
    document.body.appendChild(el);
    await Promise.resolve();   // let the render settle
    const rows = el.shadowRoot.querySelectorAll('li');
    expect(rows.length).toBe(1);
});
