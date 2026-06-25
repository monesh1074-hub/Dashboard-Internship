import { useMemo, useState } from 'react'
import { DollarSign, Percent, ShoppingCart, Users } from 'lucide-react'
import RevenueChart from '../components/charts/RevenueChart'
import SalesChart from '../components/charts/SalesChart'
import CategoryPieChart from '../components/charts/CategoryPieChart'
import FilterBar from '../components/filters/FilterBar'
import SearchBar from '../components/filters/SearchBar'
import KPICard from '../components/kpis/KPICard'
import DataTable from '../components/tables/DataTable'
import {
  categories,
  categoryData,
  filterTransactionsByDateRange,
  kpis,
  revenueData,
  salesData,
  statuses,
  transactions,
} from '../data/mockData'

const kpiIcons = {
  revenue: { icon: DollarSign, iconBg: '#EEF2FF', iconColor: '#4318FF' },
  users: { icon: Users, iconBg: '#E0F2FE', iconColor: '#0284C7' },
  orders: { icon: ShoppingCart, iconBg: '#FEF3C7', iconColor: '#D97706' },
  conversion: { icon: Percent, iconBg: '#ECFDF5', iconColor: '#059669' },
}

export default function Dashboard() {
  const [search, setSearch] = useState('')
  const [dateRange, setDateRange] = useState('30d')
  const [category, setCategory] = useState('all')
  const [status, setStatus] = useState('all')
  const [sortField, setSortField] = useState('date')
  const [sortDirection, setSortDirection] = useState('desc')

  const filteredTransactions = useMemo(() => {
    let result = filterTransactionsByDateRange(transactions, dateRange)

    if (category !== 'all') {
      result = result.filter((t) => t.category === category)
    }

    if (status !== 'all') {
      result = result.filter((t) => t.status === status)
    }

    if (search.trim()) {
      const query = search.toLowerCase()
      result = result.filter(
        (t) =>
          t.id.toLowerCase().includes(query) ||
          t.customer.toLowerCase().includes(query) ||
          t.email.toLowerCase().includes(query) ||
          t.product.toLowerCase().includes(query) ||
          t.category.toLowerCase().includes(query),
      )
    }

    return [...result].sort((a, b) => {
      let aVal = a[sortField]
      let bVal = b[sortField]

      if (sortField === 'amount') {
        aVal = Number(aVal)
        bVal = Number(bVal)
      }

      if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1
      if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1
      return 0
    })
  }, [search, dateRange, category, status, sortField, sortDirection])

  function handleSort(field) {
    if (sortField === field) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortField(field)
      setSortDirection('asc')
    }
  }

  return (
    <div className="space-y-6">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => {
          const meta = kpiIcons[kpi.id]
          return (
            <KPICard
              key={kpi.id}
              label={kpi.label}
              value={kpi.value}
              change={kpi.change}
              changeLabel={kpi.changeLabel}
              icon={meta.icon}
              iconBg={meta.iconBg}
              iconColor={meta.iconColor}
            />
          )
        })}
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <RevenueChart data={revenueData} />
        </div>
        <CategoryPieChart data={categoryData} />
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <SalesChart data={salesData} />
        <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
          <h3 className="text-lg font-bold text-slate-900">Quick Stats</h3>
          <p className="mt-1 text-sm text-slate-500">Summary based on current filters</p>
          <dl className="mt-6 space-y-4">
            <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
              <dt className="text-sm text-slate-600">Filtered transactions</dt>
              <dd className="text-lg font-bold text-slate-900">{filteredTransactions.length}</dd>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
              <dt className="text-sm text-slate-600">Total amount</dt>
              <dd className="text-lg font-bold text-brand-600">
                $
                {filteredTransactions
                  .reduce((sum, t) => sum + t.amount, 0)
                  .toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </dd>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
              <dt className="text-sm text-slate-600">Completed orders</dt>
              <dd className="text-lg font-bold text-emerald-600">
                {filteredTransactions.filter((t) => t.status === 'completed').length}
              </dd>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
              <dt className="text-sm text-slate-600">Pending orders</dt>
              <dd className="text-lg font-bold text-amber-600">
                {filteredTransactions.filter((t) => t.status === 'pending').length}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Recent Transactions</h2>
            <p className="text-sm text-slate-500">
              Search, filter, and sort transaction data
            </p>
          </div>
          <div className="w-full lg:max-w-xs">
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search transactions..."
            />
          </div>
        </div>

        <FilterBar
          dateRange={dateRange}
          category={category}
          status={status}
          onDateRangeChange={setDateRange}
          onCategoryChange={setCategory}
          onStatusChange={setStatus}
          categories={categories}
          statuses={statuses}
        />

        <DataTable
          data={filteredTransactions}
          sortField={sortField}
          sortDirection={sortDirection}
          onSort={handleSort}
        />
      </section>
    </div>
  )
}
