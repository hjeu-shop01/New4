import React, { useMemo, useState } from 'react'
import { Bell, LayoutDashboard, Menu, MoonStar, Package, Search, Settings, ShoppingCart, SunMedium, Users } from 'lucide-react'
import { AreaChart, Area, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const monthly = [
  { month: 'Jan', revenue: 22000 },
  { month: 'Feb', revenue: 28000 },
  { month: 'Mar', revenue: 34000 },
  { month: 'Apr', revenue: 30000 },
  { month: 'May', revenue: 42000 },
  { month: 'Jun', revenue: 51000 }
]

const money = (v) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', maximumFractionDigits: 0 }).format(v)

const nav = [
  [LayoutDashboard, 'Dashboard'],
  [ShoppingCart, 'Orders'],
  [Package, 'Products'],
  [Users, 'Users'],
  [Settings, 'Settings']
]

export default function App() {
  const [dark, setDark] = useState(true)
  const [authed, setAuthed] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [login, setLogin] = useState({ email: 'admin@example.com', password: 'Admin@123' })

  const stats = useMemo(() => ({
    revenue: 248500000,
    totalOrders: 1284,
    totalUsers: 48632,
    growth: 18.4
  }), [])

  const onLogin = (e) => {
    e.preventDefault()
    setAuthed(login.email === 'admin@example.com' && login.password === 'Admin@123')
    if (login.email !== 'admin@example.com' || login.password !== 'Admin@123') alert('Sai email hoặc mật khẩu')
  }

  return (
    <div className={dark ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <div className="flex min-h-screen">
          <aside className={`fixed inset-y-0 left-0 z-40 w-72 border-r border-slate-200 bg-white/95 p-4 backdrop-blur-xl transition-transform dark:border-slate-800 dark:bg-slate-950/95 lg:static lg:translate-x-0 ${menuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
            <div className="mb-8 flex items-center justify-between">
              <div>
                <div className="text-xl font-semibold">New2</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Pages only</div>
              </div>
              <button onClick={() => setMenuOpen(false)} className="rounded-xl p-2 lg:hidden">×</button>
            </div>
            <nav className="space-y-1">
              {nav.map(([Icon, label]) => (
                <button key={label} className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900">
                  <Icon className="h-4 w-4" />
                  {label}
                </button>
              ))}
            </nav>
          </aside>

          <div className="flex-1">
            <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80">
              <div className="flex items-center gap-3 px-4 py-4 sm:px-6 lg:px-8">
                <button onClick={() => setMenuOpen(true)} className="rounded-xl p-2 lg:hidden" aria-label="open menu">
                  <Menu className="h-5 w-5" />
                </button>
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input placeholder="Tìm kiếm..." className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-10 pr-4 outline-none dark:border-slate-800 dark:bg-slate-900" />
                </div>
                <button onClick={() => setDark(v => !v)} className="rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">{dark ? <SunMedium className="h-5 w-5" /> : <MoonStar className="h-5 w-5" />}</button>
                <button className="relative rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900"><Bell className="h-5 w-5" /><span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-rose-500" /></button>
              </div>
            </header>

            <main className="p-4 sm:p-6 lg:p-8">
              {!authed ? (
                <section className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-2">
                  <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900">
                    <h1 className="text-3xl font-bold tracking-tight">Account Shop</h1>
                    <p className="mt-2 text-slate-500 dark:text-slate-400">Bản tối giản chỉ cho GitHub Pages.</p>
                    <form onSubmit={onLogin} className="mt-6 space-y-3">
                      <input value={login.email} onChange={(e) => setLogin(v => ({ ...v, email: e.target.value }))} className="w-full rounded-2xl border border-slate-200 bg-transparent px-4 py-3 outline-none dark:border-slate-800" placeholder="Email admin" />
                      <input type="password" value={login.password} onChange={(e) => setLogin(v => ({ ...v, password: e.target.value }))} className="w-full rounded-2xl border border-slate-200 bg-transparent px-4 py-3 outline-none dark:border-slate-800" placeholder="Password" />
                      <button className="w-full rounded-2xl bg-slate-900 px-4 py-3 font-medium text-white dark:bg-white dark:text-slate-900">Đăng nhập admin</button>
                    </form>
                  </div>

                  <div className="grid gap-4">
                    <Card title="Tổng doanh thu" value={money(stats.revenue)} />
                    <Card title="Tổng đơn hàng" value={stats.totalOrders.toLocaleString('vi-VN')} />
                    <Card title="Số người dùng" value={stats.totalUsers.toLocaleString('vi-VN')} />
                    <Card title="Tỷ lệ tăng trưởng" value={`${stats.growth}%`} />
                  </div>
                </section>
              ) : (
                <div className="mx-auto max-w-7xl space-y-6">
                  <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                    <Card title="Tổng doanh thu" value={money(stats.revenue)} />
                    <Card title="Tổng đơn hàng" value={stats.totalOrders.toLocaleString('vi-VN')} />
                    <Card title="Số người dùng" value={stats.totalUsers.toLocaleString('vi-VN')} />
                    <Card title="Tỷ lệ tăng trưởng" value={`${stats.growth}%`} />
                  </section>

                  <section className="grid gap-6 xl:grid-cols-5">
                    <div className="xl:col-span-3 rounded-3xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
                      <div className="mb-5 flex items-center justify-between">
                        <div>
                          <h2 className="text-lg font-semibold">Doanh thu theo tháng</h2>
                          <p className="text-sm text-slate-500 dark:text-slate-400">Chỉ giữ phần cần thiết để chạy Pages</p>
                        </div>
                      </div>
                      <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={monthly}>
                            <defs>
                              <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopOpacity={0.35} />
                                <stop offset="95%" stopOpacity={0} />
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" opacity={0.12} />
                            <XAxis dataKey="month" tickLine={false} axisLine={false} />
                            <YAxis tickLine={false} axisLine={false} tickFormatter={(v) => `${v / 1000}k`} />
                            <Tooltip formatter={(v) => money(v)} />
                            <Area type="monotone" dataKey="revenue" strokeWidth={3} fillOpacity={1} fill="url(#fill)" />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div className="xl:col-span-2 rounded-3xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
                      <h2 className="text-lg font-semibold">Admin demo</h2>
                      <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">admin@example.com / Admin@123</p>
                      <div className="mt-6 space-y-3">
                        {['Products', 'Orders', 'Users'].map((item) => (
                          <div key={item} className="rounded-2xl border border-slate-200 px-4 py-3 dark:border-slate-800">{item}</div>
                        ))}
                      </div>
                    </div>
                  </section>
                </div>
              )}
            </main>
          </div>
        </div>

        {menuOpen && <button onClick={() => setMenuOpen(false)} className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden" aria-label="close menu" />}
      </div>
    </div>
  )
}

function Card({ title, value }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
      <p className="text-sm text-slate-500 dark:text-slate-400">{title}</p>
      <div className="mt-2 text-3xl font-semibold tracking-tight">{value}</div>
    </div>
  )
}
