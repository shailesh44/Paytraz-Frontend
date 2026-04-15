import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="container mx-auto px-4 py-12 sm:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-blue-600">
                <span className="text-white font-bold text-lg leading-none">P</span>
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">Paytraz</span>
            </div>
            <p className="text-slate-500 text-sm max-w-xs mb-6">
              Your digital wallet, made simple. Securely manage, send, and receive funds globally with instant escrow protection.
            </p>
            <form className="flex gap-2 max-w-sm">
              <input
                type="email"
                placeholder="Subscribe to updates"
                className="flex h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <button className="h-10 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 transition-colors">
                Subscribe
              </button>
            </form>
          </div>
          
          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Product</h4>
            <ul className="space-y-3 text-sm text-slate-500">
              <li><Link href="/personal" className="hover:text-blue-600 transition-colors">Personal Wallet</Link></li>
              <li><Link href="/vendor" className="hover:text-blue-600 transition-colors">Business Dashboard</Link></li>
              <li><Link href="/escrow" className="hover:text-blue-600 transition-colors">Escrow System</Link></li>
              <li><Link href="/checkout/demo" className="hover:text-blue-600 transition-colors">Hosted Checkout</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Developers</h4>
            <ul className="space-y-3 text-sm text-slate-500">
              <li><Link href="/docs" className="hover:text-blue-600 transition-colors">API Documentation</Link></li>
              <li><Link href="/vendor/api-settings" className="hover:text-blue-600 transition-colors">Testing Keys</Link></li>
              <li><Link href="/vendor/api-settings" className="hover:text-blue-600 transition-colors">Webhooks</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Legal</h4>
            <ul className="space-y-3 text-sm text-slate-500">
              <li><Link href="/privacy" className="hover:text-blue-600 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-blue-600 transition-colors">Terms of Service</Link></li>
              <li><Link href="/security" className="hover:text-blue-600 transition-colors">Security Setup</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t flex flex-col items-center justify-between gap-4 sm:flex-row text-sm text-slate-500">
          <p>© {new Date().getFullYear()} Paytraz. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-slate-900 transition-colors">Twitter</Link>
            <Link href="#" className="hover:text-slate-900 transition-colors">LinkedIn</Link>
            <Link href="#" className="hover:text-slate-900 transition-colors">GitHub</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
