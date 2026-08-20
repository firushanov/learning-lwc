const opportunities = [
    { name: 'Acme - 50 units',     amount: 5000 },
    { name: 'Globex - 10 units',   amount: 1200 },
    { name: 'Initech - 200 units', amount: 24000 }
];
 
opportunities.forEach(o => console.log(o.name)); // each name
opportunities.map(o => o.amount);                // [5000, 1200, 24000]
opportunities.filter(o => o.amount > 3000);      // the big deals
