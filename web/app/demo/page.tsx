const jobs = [
  { id: 'J-101', customer: 'Northside Dental', type: 'HVAC Repair', tech: 'Miguel', status: 'En Route', amount: 420 },
  { id: 'J-102', customer: 'Yakima Auto', type: 'Maintenance', tech: 'Sarah', status: 'In Progress', amount: 180 },
  { id: 'J-103', customer: 'River Apartments', type: 'Install', tech: 'Jordan', status: 'Scheduled', amount: 2100 },
]

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">SimpleField Demo</h1>
            <p className="text-sm text-gray-600">Live product walkthrough UI</p>
          </div>
          <a href="/auth/signup" className="bg-primary-600 text-white px-4 py-2 rounded-lg">Start Trial</a>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Metric label="Jobs Today" value="18" />
          <Metric label="Revenue" value="$4,820" />
          <Metric label="Active Techs" value="5" />
          <Metric label="Avg Dispatch" value="2m 14s" />
        </div>

        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-200 flex items-center justify-between">
            <h2 className="font-semibold text-gray-900">Dispatch Board</h2>
            <button className="bg-primary-600 text-white px-3 py-2 rounded-lg text-sm">+ New Job</button>
          </div>
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="text-left px-4 py-3">Job ID</th>
                <th className="text-left px-4 py-3">Customer</th>
                <th className="text-left px-4 py-3">Type</th>
                <th className="text-left px-4 py-3">Tech</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-left px-4 py-3">Amount</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job) => (
                <tr key={job.id} className="border-t border-gray-100">
                  <td className="px-4 py-3 font-medium text-gray-900">{job.id}</td>
                  <td className="px-4 py-3">{job.customer}</td>
                  <td className="px-4 py-3">{job.type}</td>
                  <td className="px-4 py-3">{job.tech}</td>
                  <td className="px-4 py-3"><StatusChip status={job.status} /></td>
                  <td className="px-4 py-3 font-medium">${job.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  )
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4">
      <p className="text-xs uppercase tracking-wide text-gray-500">{label}</p>
      <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
    </div>
  )
}

function StatusChip({ status }: { status: string }) {
  const cls =
    status === 'In Progress'
      ? 'bg-amber-100 text-amber-800'
      : status === 'En Route'
      ? 'bg-blue-100 text-blue-800'
      : 'bg-gray-100 text-gray-800'
  return <span className={`px-2 py-1 rounded-full text-xs font-medium ${cls}`}>{status}</span>
}
