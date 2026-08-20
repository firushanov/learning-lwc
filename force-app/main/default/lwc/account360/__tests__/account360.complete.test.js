import { createElement } from 'lwc';
import Account360 from 'c/account360';

// Chapter 13 starter — one assertion, not a suite. Grow this file using
// Chapter 11 (empty state, wire mocks, error path).

it('shows the card title', () => {
    const el = createElement('c-account360', { is: Account360 });
    document.body.appendChild(el);
    const card = el.shadowRoot.querySelector('lightning-card');
    expect(card.title).toBe('Account 360');
});
