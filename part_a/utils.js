// Problem 1: Reusable groupBy function
function groupBy(items, getKey) {
  return items.reduce((acc, item) => {
    console.log(item);
    const key = getKey(item);
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(item);
    return acc;
  }, {});
}

// Problem 2: Summarize expenses using groupBy and handling empty arrays
function summarize(expenses = []) {
  if (!Array.isArray(expenses) || expenses.length === 0) {
    return {
      total: 0,
      totalPerCategory: {},
      highestExpense: null,
    };
  }

  const grouped = groupBy(expenses, (e) => e.category);

  const totalPerCategory = {};
  for (const [category, items] of Object.entries(grouped)) {
    totalPerCategory[category] = items.reduce((sum, item) => sum + item.amount, 0);
  }

  const total = expenses.reduce((sum, item) => sum + item.amount, 0);

  const highestExpense = expenses.reduce((max, item) =>
    item.amount > max.amount ? item : max
  );

  return {
    total,
    totalPerCategory,
    highestExpense,
  };
}


// Test Case 1: Populated expenses array
const sampleExpenses = [
  { id: '1', title: 'Lunch', amount: 250, category: 'Food', date: '2026-12-01' },
  { id: '2', title: 'Metro Card', amount: 500, category: 'Transport', date: '2026-12-03' },
  { id: '3', title: 'Dinner', amount: 650, category: 'Food', date: '2026-12-05' },
  { id: '4', title: 'Electricity Bill', amount: 1800, category: 'Utilities', date: '2026-12-10' },
];

console.log('test 1: groupBy result:', JSON.stringify(groupBy(sampleExpenses, (e) => e.category), null, 2));
console.log('test 1: summarize result:', JSON.stringify(summarize(sampleExpenses), null, 2));

// Test Case 2: Empty expenses array edge case
const emptyExpenses = [];

console.log('test 2: groupBy result:', groupBy(emptyExpenses, (e) => e.category));
console.log('test 2: summarize result:', summarize(emptyExpenses));
