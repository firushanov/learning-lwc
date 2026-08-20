const city = account?.BillingAddress?.city;  // undefined, not a crash
const list = result?.data ?? [];             // fall back to empty
