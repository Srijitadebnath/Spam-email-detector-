import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';
import { Mail, AlertTriangle, ShieldCheck, RefreshCw, LogOut, Search } from 'lucide-react';

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({ total: 0, spam: 0, ham: 0, emails: [] });
  const [user, setUser] = useState(null);
  const [search, setSearch] = useState('');
  const [error, setError] = useState(null);

  const fetchData = () => {
    setLoading(true);
    setError(null);

    const token = localStorage.getItem('access_token');

    if (!token) {
      window.location.href = "http://127.0.0.1:8000/login";
      return;
    }

    fetch("http://127.0.0.1:8000/user", {
      headers: { "Authorization": `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(u => setUser(u))
      .catch(() => {});

    fetch("http://127.0.0.1:8000/emails", {
      headers: { "Authorization": `Bearer ${token}` }
    })
      .then(res => {
        if (res.status === 401) {
          localStorage.removeItem('access_token');
          window.location.href = "http://127.0.0.1:8000/login";
          return null;
        }
        return res.json();
      })
      .then(d => {
        if (!d) return;
        setData({
          total: d.total || 0,
          spam: d.spam || 0,
          ham: d.ham || 0,
          emails: Array.isArray(d.emails) ? d.emails : []
        });
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load emails. Please try again.");
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const pieData = [
    { name: 'Ham (Safe)', value: data.ham, color: 'var(--color-brand-teal)' },
    { name: 'Spam (Threat)', value: data.spam, color: 'var(--color-brand-salmon)' },
  ];

  const filteredEmails = (data.emails || []).filter(email =>
    email.subject.toLowerCase().includes(search.toLowerCase()) ||
    email.sender.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col md:flex-row relative">
      <aside className="w-full md:w-64 bg-[var(--color-brand-navy-lighter)]/50 backdrop-blur-xl border-b md:border-b-0 md:border-r border-white/10 p-6 flex flex-col z-20">
        <div className="flex items-center space-x-3 mb-10">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--color-brand-teal)] to-[var(--color-brand-mint)] flex items-center justify-center shadow-lg">
            <Mail size={20} className="text-[var(--color-brand-navy-light)]" />
          </div>
          <h2 className="text-xl font-bold font-[var(--font-heading)] text-white">Detector</h2>
        </div>

        {user && user.status === 'logged_in' && (
          <div className="flex items-center space-x-3 mb-6 p-3 rounded-xl bg-white/5 border border-white/10">
            {user.picture && (
              <img src={user.picture} alt="avatar" className="w-8 h-8 rounded-full" />
            )}
            <div className="overflow-hidden">
              <p className="text-white text-sm font-medium truncate">{user.name}</p>
              <p className="text-[var(--color-brand-gray-dark)] text-xs truncate">{user.email}</p>
            </div>
          </div>
        )}

        <nav className="flex-1 space-y-2">
          <a href="#" className="flex items-center space-x-3 px-4 py-3 rounded-xl bg-[var(--color-brand-teal)]/10 text-[var(--color-brand-teal)] border border-[var(--color-brand-teal)]/20 transition-all">
            <ShieldCheck size={18} />
            <span className="font-medium">Analysis Overview</span>
          </a>
          <a href="#" className="flex items-center space-x-3 px-4 py-3 rounded-xl text-[var(--color-brand-gray-dark)] hover:bg-white/5 hover:text-white transition-all">
            <AlertTriangle size={18} />
            <span className="font-medium">Threat Log</span>
          </a>
        </nav>

        <button
  onClick={() => {
    localStorage.clear();
    window.location.href = "http://127.0.0.1:8000/logout";
  }}
  className="flex items-center space-x-3 px-4 py-3 rounded-xl text-[var(--color-brand-salmon)] hover:bg-[var(--color-brand-salmon)]/10 transition-all mt-auto"
>
          <LogOut size={18} />
          <span className="font-medium">Sign Out</span>
        </button>
      </aside>

      <main className="flex-1 p-6 md:p-10 overflow-y-auto z-10">
        <div className="max-w-6xl mx-auto space-y-8 animate-[fade-in_0.5s_ease-out]">

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold font-[var(--font-heading)] text-white">Inbox Analysis</h1>
              <p className="text-[var(--color-brand-gray-dark)] mt-1">Real-time breakdown of your email traffic.</p>
            </div>
            <button
              onClick={fetchData}
              className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-white transition-all max-w-max"
            >
              <RefreshCw size={16} className={loading ? "animate-spin text-[var(--color-brand-teal)]" : "text-[var(--color-brand-teal)]"} />
              <span>Refresh Data</span>
            </button>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-red-400 text-sm">
              {error} <button onClick={fetchData} className="underline ml-2">Retry</button>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-glass p-6 rounded-2xl border-t-4 border-t-[var(--color-brand-teal)]">
              <p className="text-[var(--color-brand-gray-dark)] text-sm font-medium mb-1">Total Processed</p>
              <h3 className="text-4xl font-bold text-white font-[var(--font-heading)]">{loading ? '...' : data.total}</h3>
            </div>
            <div className="bg-glass p-6 rounded-2xl border-t-4 border-t-[var(--color-brand-mint)]">
              <p className="text-[var(--color-brand-gray-dark)] text-sm font-medium mb-1">Ham (Safe) Emails</p>
              <h3 className="text-4xl font-bold text-white font-[var(--font-heading)]">{loading ? '...' : data.ham}</h3>
            </div>
            <div className="bg-glass p-6 rounded-2xl border-t-4 border-t-[var(--color-brand-salmon)]">
              <p className="text-[var(--color-brand-gray-dark)] text-sm font-medium mb-1">Spam (Blocked)</p>
              <h3 className="text-4xl font-bold text-white font-[var(--font-heading)]">{loading ? '...' : data.spam}</h3>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Distribution Pie Chart */}
            <div className="bg-glass p-6 rounded-3xl min-h-[400px] flex flex-col">
              <h3 className="text-xl font-bold font-[var(--font-heading)] text-white mb-6">Distribution</h3>
              <div className="flex-1 relative">
                {loading ? (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 border-4 border-[var(--color-brand-navy-lighter)] border-t-[var(--color-brand-teal)] rounded-full animate-spin"></div>
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={pieData} innerRadius={80} outerRadius={120} paddingAngle={5} dataKey="value" stroke="none">
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <RechartsTooltip
                        contentStyle={{ backgroundColor: 'var(--color-brand-navy-light)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: 'white' }}
                        itemStyle={{ color: 'white' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                )}
              </div>
              <div className="flex justify-center space-x-6 mt-4">
                {pieData.map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <span className="text-sm text-[var(--color-brand-gray-dark)]">{item.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Senders Chart */}
            <div className="bg-glass p-6 rounded-3xl min-h-[400px] flex flex-col">
              <h3 className="text-xl font-bold font-[var(--font-heading)] text-white mb-6">Top Senders</h3>
              <div className="flex-1 relative">
                {loading ? (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 border-4 border-[var(--color-brand-navy-lighter)] border-t-[var(--color-brand-teal)] rounded-full animate-spin"></div>
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      layout="vertical"
                      data={
                        Object.entries(
                          (data.emails || []).reduce((acc, email) => {
                            const domain = email.sender.match(/@([\w.]+)/)?.[1] || email.sender;
                            acc[domain] = acc[domain] || { name: domain, spam: 0, ham: 0 };
                            acc[domain][email.label]++;
                            return acc;
                          }, {})
                        )
                        .map(([_, v]) => v)
                        .sort((a, b) => (b.spam + b.ham) - (a.spam + a.ham))
                        .slice(0, 7)
                      }
                      margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
                    >
                      <XAxis type="number" stroke="rgba(255,255,255,0.3)" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 11 }} />
                      <YAxis type="category" dataKey="name" stroke="rgba(255,255,255,0.3)" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 10 }} width={120} />
                      <RechartsTooltip
                        cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                        contentStyle={{ backgroundColor: 'var(--color-brand-navy-light)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                      />
                      <Bar dataKey="ham" name="Ham" stackId="a" fill="var(--color-brand-teal)" radius={[0, 0, 0, 0]} />
                      <Bar dataKey="spam" name="Spam" stackId="a" fill="var(--color-brand-salmon)" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>
          </div>

          {/* Email Table */}
          <div className="bg-glass p-6 rounded-3xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
              <h3 className="text-xl font-bold font-[var(--font-heading)] text-white">Recent Analysis Logs</h3>
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-brand-gray-dark)]" />
                <input
                  type="text"
                  placeholder="Search emails..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9 pr-4 py-2 bg-[var(--color-brand-navy)]/50 border border-white/10 rounded-xl focus:outline-none focus:border-[var(--color-brand-teal)] text-sm text-white placeholder-white/30"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              {loading ? (
                <div className="py-12 flex justify-center">
                  <div className="w-8 h-8 border-4 border-[var(--color-brand-navy-lighter)] border-t-[var(--color-brand-teal)] rounded-full animate-spin"></div>
                </div>
              ) : filteredEmails.length === 0 ? (
                <div className="py-12 text-center text-[var(--color-brand-gray-dark)]">
                  No emails found.
                </div>
              ) : (
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 text-[var(--color-brand-gray-dark)] text-sm">
                      <th className="pb-3 font-medium">Status</th>
                      <th className="pb-3 font-medium">Sender</th>
                      <th className="pb-3 font-medium">Subject</th>
                      <th className="pb-3 font-medium text-right">Spam %</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredEmails.map((email) => (
                      <tr key={email.id} className="border-b border-white/5 hover:bg-white/5 transition-colors group">
                        <td className="py-4 pr-4">
                          <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium border ${
                            email.label === 'ham'
                              ? 'bg-[var(--color-brand-teal)]/10 text-[var(--color-brand-mint)] border-[var(--color-brand-teal)]/20'
                              : 'bg-[var(--color-brand-salmon)]/10 text-[var(--color-brand-salmon)] border-[var(--color-brand-salmon)]/20'
                          }`}>
                            {email.label === 'ham' ? 'Ham (Safe)' : 'Spam'}
                          </span>
                        </td>
                        <td className="py-4 pr-4 text-white font-medium text-sm max-w-[150px] truncate">{email.sender}</td>
                        <td className="py-4 pr-4 text-[var(--color-brand-gray-light)] text-sm max-w-xs truncate">{email.subject}</td>
                        <td className="py-4 text-right">
                          <span className={`text-sm font-bold ${email.label === 'spam' ? 'text-[var(--color-brand-salmon)]' : 'text-[var(--color-brand-teal)]'}`}>
                            {Math.round(email.spam_probability * 100)}%
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>

        </div>
      </main>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}} />
    </div>
  );
}