import { createElement } from 'lwc';
import Account360 from 'c/account360';

afterEach(() => {
    while (document.body.firstChild) {
        document.body.removeChild(document.body.firstChild);
    }
});

it('shows the card title', () => {
    // Arrange
    const el = createElement('c-account360', { is: Account360 });
    // Act
    document.body.appendChild(el);
    // Assert
    const card = el.shadowRoot.querySelector('lightning-card');
    expect(card.title).toBe('Account 360');
});
