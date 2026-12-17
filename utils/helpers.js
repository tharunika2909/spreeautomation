function generateCheckoutData() {
  const uniqueId = Date.now();
  return {
    email: `testuser_${uniqueId}@example.com`,
    firstName: `User${uniqueId.toString().slice(-4)}`,
    lastName: 'Automation',
    address: `${Math.floor(100 + Math.random() * 899)} Main Street`,
    city: 'New York',
    state: 'New York',
    zip: `${Math.floor(10000 + Math.random() * 89999)}`,
    country: 'United States',
    phone: `555${Math.floor(1000000 + Math.random() * 8999999)}`,
  };
}

module.exports = { generateCheckoutData };