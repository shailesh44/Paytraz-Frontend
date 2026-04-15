import Link from "next/link"
import { ArrowRight, Wallet, TrendingUp, ShieldCheck } from "lucide-react"

import { BalanceCard } from "@/components/wallet/BalanceCard"
import { QuickTransactionTable } from "@/components/dashboard/QuickTransactionTable"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"

// Mock data
const recentTransactions = [
  { id: "1", type: "received" as const, title: "From John Doe", date: "Today, 2:45 PM", amount: 150.00, status: "completed" as const },
  { id: "2", type: "purchase" as const, title: "Netflix Subscription", date: "Yesterday", amount: 15.99, status: "completed" as const },
  { id: "3", type: "sent" as const, title: "To Sarah Smith", date: "Oct 12, 2023", amount: 50.00, status: "pending" as const },
  { id: "4", type: "deposit" as const, title: "Bank Transfer", date: "Oct 10, 2023", amount: 1000.00, status: "completed" as const },
]

export default function PersonalDashboardPage() {
  return (
    <div className="space-y-8 max-w-6xl">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Good afternoon, User!</h1>
        <p className="text-sm text-slate-500 mt-1">Here is a summary of your wallet and recent activity.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Balance & Quick Stats */}
        <div className="lg:col-span-1 space-y-6">
          <BalanceCard balance={2450.75} />

          <div className="grid grid-cols-2 gap-4">
            <Card className="bg-slate-50 border-0">
              <CardContent className="p-4">
                <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center mb-3">
                  <TrendingUp className="h-4 w-4 text-emerald-600" />
                </div>
                <p className="text-xs text-slate-500 font-medium mb-1">Total In</p>
                <p className="text-lg font-bold text-slate-900">$1,450.00</p>
              </CardContent>
            </Card>
            <Card className="bg-slate-50 border-0">
              <CardContent className="p-4">
                <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center mb-3">
                  <Wallet className="h-4 w-4 text-blue-600" />
                </div>
                <p className="text-xs text-slate-500 font-medium mb-1">Total Out</p>
                <p className="text-lg font-bold text-slate-900">$325.50</p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-emerald-200">
            <CardContent className="p-5 flex items-start gap-4">
              <ShieldCheck className="h-5 w-5 text-emerald-600 mt-0.5 shrink-0" />
              <div>
                <h3 className="text-sm font-semibold text-slate-900">Identity Verified</h3>
                <p className="text-xs text-slate-500 mt-1">Your account limits are fully lifted. You can now send and receive up to $100k daily.</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Transactions & Activity */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="h-full flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle>Recent Activity</CardTitle>
              <Button variant="ghost" className="text-blue-600 hover:text-blue-700 hover:bg-blue-50" asChild size="sm">
                <Link href="/personal/transactions">
                  View All <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent className="flex-1">
              <QuickTransactionTable transactions={recentTransactions} />
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  )
}
