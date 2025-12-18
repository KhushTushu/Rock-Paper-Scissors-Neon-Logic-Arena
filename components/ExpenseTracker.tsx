
import React, { useState, useMemo } from 'react';
import { Expense } from '../types';

const ExpenseTracker: React.FC = () => {
  const [expenses, setExpenses] = useState<Expense[]>([
    { id: '1', amount: 120, category: 'Food', description: 'Weekly groceries', date: '2024-03-20' },
    { id: '2', amount: 45, category: 'Transport', description: 'Uber ride', date: '2024-03-21' },
    { id: '3', amount: 800, category: 'Rent', description: 'Monthly rent', date: '2024-03-01' },
  ]);

  const [desc, setDesc] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('General');

  const total = useMemo(() => expenses.reduce((acc, curr) => acc + curr.amount, 0), [expenses]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!desc || !amount) return;
    const newExpense: Expense = {
      id: Date.now().toString(),
      amount: parseFloat(amount),
      description: desc,
      category,
      date: new Date().toISOString().split('T')[0]
    };
    setExpenses([newExpense, ...expenses]);
    setDesc('');
    setAmount('');
  };

  const categories = ['Food', 'Transport', 'Rent', 'Entertainment', 'General'];

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 p-8 md:p-16 flex flex-col items-center">
      <div className="max-w-4xl w-full flex flex-col gap-12">
        <header className="flex justify-between items-end">
          <div className="space-y-1">
            <h2 className="text-3xl font-light tracking-tight text-zinc-900">Financial Calm</h2>
            <p className="text-zinc-400 text-sm">Mindful tracking of your resources.</p>
          </div>
          <div className="text-right">
            <span className="text-xs uppercase tracking-widest text-zinc-400 font-bold block mb-1">Total Spending</span>
            <span className="text-5xl font-light text-zinc-800 tracking-tighter">${total.toLocaleString()}</span>
          </div>
        </header>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Add Form */}
          <div className="space-y-8">
            <section className="bg-white p-8 rounded-3xl shadow-sm border border-zinc-100">
              <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-6">New Entry</h3>
              <form onSubmit={handleAdd} className="space-y-4">
                <input
                  placeholder="Description"
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  className="w-full border-b border-zinc-200 py-2 px-1 focus:border-zinc-800 focus:outline-none transition-colors"
                />
                <div className="flex gap-4">
                  <input
                    type="number"
                    placeholder="Amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="flex-1 border-b border-zinc-200 py-2 px-1 focus:border-zinc-800 focus:outline-none transition-colors"
                  />
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="border-b border-zinc-200 py-2 px-1 focus:border-zinc-800 focus:outline-none transition-colors"
                  >
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <button 
                  type="submit"
                  className="w-full mt-4 py-3 bg-zinc-900 text-white rounded-xl hover:bg-zinc-800 transition-colors font-medium shadow-md"
                >
                  Record Expense
                </button>
              </form>
            </section>

            {/* Visuals */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-zinc-900 p-6 rounded-3xl text-white">
                <span className="text-[10px] uppercase font-bold tracking-widest opacity-50 block mb-2">Health Score</span>
                <div className="text-2xl font-light">Great</div>
                <div className="w-full bg-white/10 h-1 mt-4 rounded-full overflow-hidden">
                  <div className="bg-green-400 h-full w-[85%]" />
                </div>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-zinc-100 shadow-sm">
                <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-400 block mb-2">Frequency</span>
                <div className="text-2xl font-light text-zinc-800">Stable</div>
              </div>
            </div>
          </div>

          {/* List */}
          <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
            <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-2">History</h3>
            {expenses.map((exp) => (
              <div 
                key={exp.id} 
                className="group flex items-center justify-between p-5 bg-white rounded-2xl border border-transparent hover:border-zinc-200 hover:shadow-sm transition-all animate-in slide-in-from-bottom-4 fade-in"
              >
                <div className="flex gap-4 items-center">
                  <div className={`w-2 h-2 rounded-full ${
                    exp.category === 'Food' ? 'bg-amber-400' :
                    exp.category === 'Transport' ? 'bg-blue-400' :
                    exp.category === 'Rent' ? 'bg-purple-400' : 'bg-zinc-300'
                  }`} />
                  <div>
                    <h4 className="font-medium text-zinc-900">{exp.description}</h4>
                    <p className="text-xs text-zinc-400 uppercase tracking-widest font-bold">{exp.category} • {exp.date}</p>
                  </div>
                </div>
                <span className="font-semibold text-zinc-800">-${exp.amount}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpenseTracker;
