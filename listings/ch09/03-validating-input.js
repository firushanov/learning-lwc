const inputs = [...this.template.querySelectorAll('lightning-input')];
const allValid = inputs.reduce(
    (valid, input) => input.reportValidity() && valid, true);
