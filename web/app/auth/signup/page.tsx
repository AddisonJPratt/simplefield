import Link from 'next/link'

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Start your free trial</h1>
        <p className="text-gray-600 mb-6">Get dispatch, jobs, and invoicing in 10 minutes.</p>

        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Company name</label>
            <input className="w-full px-3 py-2 border rounded-lg" placeholder="Acme HVAC" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input className="w-full px-3 py-2 border rounded-lg" type="email" placeholder="you@company.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input className="w-full px-3 py-2 border rounded-lg" type="password" placeholder="Create password" />
          </div>
          <button type="button" className="w-full bg-primary-600 text-white py-2.5 rounded-lg hover:bg-primary-700">Create Account</button>
        </form>

        <div className="mt-4 text-sm text-gray-600">
          Already have an account? <Link className="text-primary-600" href="/auth/login">Sign in</Link>
        </div>
        <div className="mt-2 text-sm text-gray-600">
          Or <Link className="text-primary-600" href="/demo">view live demo</Link>
        </div>
      </div>
    </div>
  )
}
