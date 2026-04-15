import { Store, Link2, CheckCircle2, Copy } from "lucide-react"

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { Badge } from "@/components/ui/Badge"

export default function PaymentIntegrationPage() {
  return (
    <div className="space-y-6 max-w-4xl">
      
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Payment Integrations</h1>
        <p className="text-sm text-slate-500 mt-1">Connect your Paytraz wallet to third-party services and manage active subscriptions.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Connected Services */}
        <Card className="md:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Active Connections</CardTitle>
                <CardDescription>Applications authorized to charge your wallet.</CardDescription>
              </div>
              <Badge variant="success">2 Active</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            
            <div className="flex items-center justify-between p-4 border border-slate-200 rounded-xl bg-slate-50">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 bg-black text-white rounded-lg flex items-center justify-center font-bold text-xl">
                  N
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Netflix</h4>
                  <p className="text-sm text-slate-500">Connected Oct 15, 2023</p>
                </div>
              </div>
              <Button variant="outline" size="sm" className="text-red-600 hover:bg-red-50 hover:text-red-700 border-red-200">
                Revoke
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 border border-slate-200 rounded-xl bg-slate-50">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 bg-[#FF9900] text-white rounded-lg flex items-center justify-center font-bold text-xl">
                  a
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Amazon Marketplace</h4>
                  <p className="text-sm text-slate-500">Connected Sep 01, 2023</p>
                </div>
              </div>
              <Button variant="outline" size="sm" className="text-red-600 hover:bg-red-50 hover:text-red-700 border-red-200">
                Revoke
              </Button>
            </div>

          </CardContent>
        </Card>

        {/* Browser Extension / 1-Click Link */}
        <Card>
          <CardHeader>
            <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center mb-2">
              <Link2 className="h-5 w-5 text-blue-600" />
            </div>
            <CardTitle>1-Click Checkout</CardTitle>
            <CardDescription>Enable instant payments across the web.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-600 mb-6 border-l-2 border-blue-600 pl-3">
              By enabling 1-Click Checkout, supported merchants can securely process payments without you needing to log in every time.
            </p>
            <div className="flex items-center justify-between p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-800 text-sm font-medium mb-4">
              <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> Enabled</span>
              <Button variant="ghost" size="sm" className="h-7 text-emerald-700 hover:bg-emerald-100">Disable</Button>
            </div>
            <Button className="w-full" variant="outline">Install Browser Extension</Button>
          </CardContent>
        </Card>

        {/* Merchant Connect */}
        <Card>
          <CardHeader>
            <div className="h-10 w-10 bg-purple-100 rounded-full flex items-center justify-center mb-2">
              <Store className="h-5 w-5 text-purple-600" />
            </div>
            <CardTitle>Upgrade to Merchant</CardTitle>
            <CardDescription>Start accepting payments for your business.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-600 mb-6">
              Unlock the Vendor Dashboard, create Hosted Checkouts, and generate API keys to accept payments globally.
            </p>
            <ul className="text-sm text-slate-500 space-y-2 mb-6">
              <li className="flex items-center gap-2">• <span className="text-slate-700 font-medium">1.5%</span> flat transaction fee</li>
              <li className="flex items-center gap-2">• Built-in Escrow System</li>
              <li className="flex items-center gap-2">• Crypto conversions</li>
            </ul>
            <Button className="w-full bg-slate-900 text-white hover:bg-slate-800">
              Apply for Merchant Account
            </Button>
          </CardContent>
        </Card>

      </div>
    </div>
  )
}
