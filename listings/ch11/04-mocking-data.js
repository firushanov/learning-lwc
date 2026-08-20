import { getRecord } from 'lightning/uiRecordApi';

it('shows the account name in the title', async () => {
    const el = createElement('c-account360', { is: Account360 });
    document.body.appendChild(el);

    // feed the wire, as if the server had answered
    getRecord.emit({ fields: { Name: { value: 'Acme' } } });
    await Promise.resolve();

    const card = el.shadowRoot.querySelector('lightning-card');
    expect(card.title).toBe('Account 360 — Acme');
});
