import { Banknote, TrendingUp, CreditCard, ArrowUpRight } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/Card"
import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { SalesChart } from "@/components/vendor/SalesChart"
import { PayoutRequestModal } from "@/components/vendor/PayoutRequestModal"
import { CryptoConvertModal } from "@/components/vendor/CryptoConvertModal"
import Link from "next/link"

export default function VendorDashboardPage() {
  return (
    <div className="space-y-6">
      
      {/* Header & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Merchant Overview</h1>
          <p className="text-sm text-slate-500 mt-1">Manage your business sales, payouts, and integrations.</p>
        </div>
        <div className="flex items-center gap-3">
          <CryptoConvertModal />
          <PayoutRequestModal />
        </div>
      </div>

      {/* Top Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <Banknote className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$45,231.89</div>
            <p className="text-xs flex items-center mt-1 text-emerald-600">
              <TrendingUp className="h-3 w-3 mr-1" />
              +20.1% from last month
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available for Payout</CardTitle>
            <CreditCard className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$8,780.00</div>
            <p className="text-xs text-slate-500 mt-1">Cleared funds</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Processing</CardTitle>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              className="h-4 w-4 text-slate-500"
            >
              <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
            </svg>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$1,290.00</div>
            <p className="text-xs text-slate-500 mt-1">Settling in 1-2 days</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Escrow Hold</CardTitle>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              className="h-4 w-4 text-amber-500"
            >
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$12,450.00</div>
            <p className="text-xs text-slate-500 mt-1 flex items-center gap-1 group cursor-pointer hover:text-blue-600 transition-colors">
              <Link href="/escrow" className="flex items-center">
                View 3 held transactions <ArrowUpRight className="h-3 w-3 ml-1" />
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-7">
        
        {/* Main Chart Section */}
        <Card className="md:col-span-5">
          <CardHeader>
            <CardTitle>Sales Performance</CardTitle>
            <p className="text-sm text-slate-500">Overview of your transaction volume over the last 7 days.</p>
          </CardHeader>
          <CardContent>
            <SalesChart />
          </CardContent>
        </Card>

        {/* Side Panel Sections */}
        <div className="md:col-span-2 space-y-6">
          
          <Card>
            <CardHeader>
              <CardTitle>Banking Info</CardTitle>
              <p className="text-sm text-slate-500">Your connected payout accounts</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                    <Banknote className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">Chase Bank</p>
                    <p className="text-xs text-slate-500">Checking •••• 1234</p>
                  </div>
                </div>
                <Badge variant="success">Active</Badge>
              </div>
              
              <div className="pt-4 border-t border-slate-100 text-sm">
                Next scheduled payout: <span className="font-medium text-slate-900">Tomorrow</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button asChild variant="outline" className="w-full" size="sm">
                <Link href="/vendor/banking">Manage Accounts</Link>
              </Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Developer Tools</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm text-slate-600">
                <div className="flex items-center justify-between">
                  <span>Checkout API</span>
                  <Badge variant="default" className="bg-slate-900 hover:bg-slate-800">Ready</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span>Webhooks</span>
                  <Badge variant="secondary">2 Active</Badge>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button asChild variant="secondary" className="w-full text-blue-700 bg-blue-50 hover:bg-blue-100 border-0" size="sm">
                <Link href="/vendor/api-settings">View API Settings</Link>
              </Button>
            </CardFooter>
          </Card>

        </div>
      </div>
    </div>
  )
}
