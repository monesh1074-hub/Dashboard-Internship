import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react'

const statusStyles = {
  completed: 'bg-emerald-50 text-emerald-700',
  pending: 'bg-amber-50 text-amber-700',
  failed: 'bg-red-50 text-red-700',
}

const columns = [
  { key: 'id', label: 'Transaction ID' },
  { key: 'customer', label: 'Customer' },
  { key: 'product', label: 'Product' },
  { key: 'category', label: 'Category' },
  { key: 'amount', label: 'Amount', align: 'right' },
  { key: 'status', label: 'Status' },
  { key: 'date', label: 'Date', align: 'right' },
]

function SortIcon({ field, sortField, sortDirection }) {
  if (field !== sortField) {
    return <ArrowUpDown className="h-3.5 w-3.5 text-slate-300" />
  }
  return sortDirection === 'asc' ? (
    <ArrowUp className="h-3.5 w-3.5 text-brand-600" />
  ) : (
    <ArrowDown className="h-3.5 w-3.5 text-brand-600" />
  )
}

export default function DataTable({ data, sortField, sortDirection, onSort }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[800px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/80">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`px-5 py-3.5 font-semibold text-slate-600 ${
                    col.align === 'right' ? 'text-right' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSort(col.key)}
                    className={`inline-flex items-center gap-1.5 transition hover:text-brand-600 ${
                      col.align === 'right' ? 'ml-auto' : ''
                    }`}
                  >
                    {col.label}
                    <SortIcon
                      field={col.key}
                      sortField={sortField}
                      sortDirection={sortDirection}
                    />
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-5 py-12 text-center text-slate-400">
                  No transactions match your filters.
                </td>
              </tr>
            ) : (
              data.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-slate-50 transition hover:bg-slate-50/60"
                >
                  <td className="px-5 py-4 font-medium text-brand-600">{row.id}</td>
                  <td className="px-5 py-4">
                    <p className="font-medium text-slate-800">{row.customer}</p>
                    <p className="text-xs text-slate-400">{row.email}</p>
                  </td>
                  <td className="px-5 py-4 text-slate-700">{row.product}</td>
                  <td className="px-5 py-4 text-slate-600">{row.category}</td>
                  <td className="px-5 py-4 text-right font-semibold text-slate-800">
                    ${row.amount.toFixed(2)}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${statusStyles[row.status]}`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right text-slate-500">{row.date}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
