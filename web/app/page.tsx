import Link from 'next/link'
import { Check, Wrench, Calendar, MessageSquare, CreditCard, Smartphone } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <Wrench className="h-8 w-8 text-primary-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">SimpleField</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#features" className="text-gray-600 hover:text-gray-900">Features</a>
              <a href="#pricing" className="text-gray-600 hover:text-gray-900">Pricing</a>
              <a href="#testimonials" className="text-gray-600 hover:text-gray-900">Testimonials</a>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/auth/login" className="text-gray-600 hover:text-gray-900">Sign In</Link>
              <Link 
                href="/auth/signup" 
                className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700"
              >
                Start Free Trial
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-primary-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Field service software
              <br />
              <span className="text-primary-600">that just works</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Built for solo contractors and small crews who need to schedule jobs, 
              dispatch techs, and get paid—without the enterprise complexity or price tag.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link 
                href="/auth/signup"
                className="bg-primary-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-700"
              >
                Start 14-Day Free Trial
              </Link>
              <Link
                href="/demo"
                className="bg-white text-gray-700 border border-gray-300 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-50"
              >
                Watch Demo
              </Link>
            </div>
            <p className="mt-4 text-sm text-gray-500">No credit card required • Setup in 10 minutes • Cancel anytime</p>
          </div>
        </div>
      </section>

      {/* Pain Point Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <blockquote className="text-2xl md:text-3xl font-medium text-gray-800 italic">
            "Paying over $1k a month just for software feels absolutely insane 
            when I'm trying to keep overhead low. That's more than my insurance costs."
          </blockquote>
          <p className="mt-4 text-gray-600">— Solo electrical contractor making $185k/year</p>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Everything you need, nothing you don't</h2>
            <p className="text-xl text-gray-600">Built specifically for contractors with 1-10 technicians</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Calendar className="h-8 w-8 text-primary-600" />}
              title="Simple Scheduling"
              description="Drag-and-drop calendar with conflict detection. Schedule jobs in seconds, not minutes."
            />
            <FeatureCard 
              icon={<Smartphone className="h-8 w-8 text-primary-600" />}
              title="Mobile Dispatch"
              description="Techs get SMS notifications and use our simple mobile app to update job status in real-time."
            />
            <FeatureCard 
              icon={<MessageSquare className="h-8 w-8 text-primary-600" />}
              title="Text Reminders"
              description="Automated SMS confirmations, reminders, and 'tech on the way' notifications."
            />
            <FeatureCard 
              icon={<CreditCard className="h-8 w-8 text-primary-600" />}
              title="Easy Invoicing"
              description="Generate invoices instantly. Collect payments online or in the field."
            />
            <FeatureCard 
              icon={<Check className="h-8 w-8 text-primary-600" />}
              title="Customer History"
              description="Full job history, notes, and photos for every customer. Never forget a detail."
            />
            <FeatureCard 
              icon={<Wrench className="h-8 w-8 text-primary-600" />}
              title="10-Minute Setup"
              description="No implementation team, no 6-month onboarding. Get your first job scheduled today."
            />
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Simple, transparent pricing</h2>
            <p className="text-xl text-gray-600">No setup fees. No annual contracts. No surprises.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <PricingCard 
              name="Solo"
              price="$49"
              description="Perfect for owner-operators"
              features={[
                '1 user (owner/tech)',
                'Unlimited customers',
                'Unlimited jobs',
                '500 SMS/month included',
                'Mobile app',
                'Email support',
              ]}
            />
            <PricingCard 
              name="Crew"
              price="$79"
              description="For growing teams up to 5 techs"
              features={[
                'Up to 5 technicians',
                'Unlimited customers',
                'Unlimited jobs',
                '1,000 SMS/month included',
                'Mobile app for all techs',
                'Priority support',
              ]}
              highlighted
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to simplify your field service business?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Join contractors who switched from spreadsheets and overpriced enterprise software.
          </p>
          <Link 
            href="/auth/signup"
            className="bg-white text-primary-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100"
          >
            Start Your Free 14-Day Trial
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <Wrench className="h-6 w-6 text-primary-500" />
              <span className="ml-2 text-lg font-bold text-white">SimpleField</span>
            </div>
            <p>© 2026 SimpleField. Built for contractors, not corporations.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <div className="mb-4">{icon}</div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  )
}

function PricingCard({ name, price, description, features, highlighted = false }: { 
  name: string
  price: string
  description: string
  features: string[]
  highlighted?: boolean
}) {
  return (
    <div className={`p-8 rounded-xl ${highlighted ? 'bg-primary-600 text-white' : 'bg-gray-50 text-gray-900'} ${highlighted ? 'ring-4 ring-primary-200' : ''}`}>
      <h3 className="text-2xl font-bold mb-2">{name}</h3>
      <div className="flex items-baseline mb-4">
        <span className="text-4xl font-bold">{price}</span>
        <span className={`ml-2 ${highlighted ? 'text-primary-100' : 'text-gray-500'}`}>/month</span>
      </div>
      <p className={`mb-6 ${highlighted ? 'text-primary-100' : 'text-gray-600'}`}>{description}</p>
      
      <ul className="space-y-3">
        {features.map((feature, i) => (
          <li key={i} className="flex items-center">
            <Check className={`h-5 w-5 mr-3 ${highlighted ? 'text-primary-200' : 'text-primary-600'}`} />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      
      <Link 
        href="/auth/signup"
        className={`mt-8 block w-full text-center py-3 rounded-lg font-semibold ${
          highlighted 
            ? 'bg-white text-primary-600 hover:bg-gray-100' 
            : 'bg-primary-600 text-white hover:bg-primary-700'
        }`}
      >
        Start Free Trial
      </Link>
    </div>
  )
}