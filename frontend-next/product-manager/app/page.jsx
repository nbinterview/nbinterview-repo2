'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';


const ALL_CATEGORIES = ['Food', 'Transport', 'Utilities', 'Entertainment', 'Shopping', 'Other'];

export default function DashboardPage() {
  const [selectedMonth, setSelectedMonth] = useState(() =>
    new Date().toISOString().slice(0, 7)
  );
  const [total, setTotal] = useState(0);
  const [breakdown, setBreakdown] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSummary = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `http://localhost:5000/api/expenses/summary?month=${selectedMonth}`
        );
        const data = await res.json();

        console.log('------fetch summary data', data);

        if (data.success) {
          setTotal(data.total || 0);
          setBreakdown(data.totalPerCategory || []);
        }
      } catch (err) {
        console.error('Failed to load summary:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchSummary();
  }, [selectedMonth]);

  const chartData = ALL_CATEGORIES.map((cat) => {
    const found = breakdown.find((item) => item.category === cat);
    return {
      category: cat,
      total: found ? found.total : 0,
    };
  });

  console.log('------------chartData', chartData);

  const topCategory = breakdown[0] || { category: 'None', total: 0 };
  const maxSpend = Math.max(...chartData.map((d) => d.total));
  const yMax = Math.ceil(maxSpend);

  console.log('-----------topcate', topCategory, maxSpend, yMax);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-800">Dashboard Overview</h1>

        <div className="flex items-center gap-3">
          <input
            type="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-800"
          />

          <Link
            href="/expenses"
            className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700"
          >
            Manage Expenses
          </Link>
        </div>
      </div>

      {loading ? (
        <p className="text-center py-10 text-gray-500">Loading dashboard...</p>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <p className="text-sm font-medium text-gray-500">
                This Months Total ({selectedMonth})
              </p>
              <p className="text-3xl font-bold text-indigo-600 mt-2">
                ₹{total.toLocaleString('en-IN')}
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <p className="text-sm font-medium text-gray-500">Top Category</p>
              <div className="flex items-baseline gap-3 mt-2">
                <p className="text-3xl font-bold text-gray-800">{topCategory.category}</p>
                {topCategory.total > 0 && (
                  <span className="text-sm font-semibold text-indigo-600">
                    (₹{topCategory.total.toLocaleString('en-IN')})
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold text-gray-800">Expenses by Category (₹)</h2>
              <span className="text-xs text-gray-500">{selectedMonth}</span>
            </div>

            {total === 0 ? (
              <p className="text-sm text-gray-500 py-12 text-center">
                No expenses recorded for {selectedMonth}. Add expenses to see the bar chart.
              </p>
            ) : (
              <div className="flex gap-4 pt-4">

                <div className="flex-1 flex flex-col">
                  <div className="relative h-64 border-l border-b border-gray-300 flex items-end justify-around px-2 sm:px-6">


                    {chartData.map((item) => {
                      const heightPercent = Math.round((item.total / yMax) * 100);
                      return (
                        <div
                          key={item.category}
                          className="relative z-10 flex flex-col items-center justify-end h-full w-10 sm:w-14"
                        >
                          {item.total > 0 && (
                            <span className="text-xs font-semibold text-gray-700 mb-1.5">
                              ₹{item.total.toLocaleString('en-IN')}
                            </span>
                          )}

                          <div
                            style={{
                              height: `${heightPercent}%`,
                              minHeight: item.total > 0 ? '6px' : '0px',
                            }}
                            title={`${item.category}: ₹${item.total.toLocaleString('en-IN')}`}
                            className="w-full bg-indigo-600 rounded-t-md transition-all duration-500 hover:bg-indigo-500"
                          />
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex justify-around px-2 sm:px-6 pt-3 text-xs font-medium text-gray-600">
                    {chartData.map((item) => (
                      <span key={item.category} className="w-10 sm:w-14 text-center truncate">
                        {item.category}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
