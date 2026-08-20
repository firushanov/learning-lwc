import { createElement } from 'lwc';
import Account360 from 'c/account360';
import { getRecord } from 'lightning/uiRecordApi';

afterEach(() => {
    while (document.body.firstChild) {
        document.body.removeChild(document.body.firstChild);
    }
});

it('shows the account name in the title', async () => {
    const el = createElement('c-account360', { is: Account360 });
    document.body.appendChild(el);

    // feed the LDS wire, as if the server had answered (Chapter 11 listing 04)
    getRecord.emit({ fields: { Name: { value: 'Acme' } } });
    await Promise.resolve();

    const card = el.shadowRoot.querySelector('lightning-card');
    expect(card.title).toBe('Account 360 — Acme');
});
