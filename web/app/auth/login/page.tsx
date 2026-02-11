import Link from 'next/link'

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome back</h1>
        <p className="text-gray-600 mb-6">Sign in to manage your dispatch board.</p>

        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input className="w-full px-3 py-2 border rounded-lg" type="email" placeholder="you@company.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input className="w-full px-3 py-2 border rounded-lg" type="password" placeholder="••••••••" />
          </div>
          <button type="button" className="w-full bg-primary-600 text-white py-2.5 rounded-lg hover:bg-primary-700">Sign In</button>
        </form>

        <div className="mt-4 text-sm text-gray-600">
          Don’t have an account? <Link className="text-primary-600" href="/auth/signup">Create one</Link>
        </div>
        <div className="mt-2 text-sm text-gray-600">
          Or <Link className="text-primary-600" href="/demo">view live demo</Link>
        </div>
      </div>
    </div>
  )
}
