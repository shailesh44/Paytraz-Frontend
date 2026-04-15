import Link from "next/link"
import { ArrowLeft, Clock } from "lucide-react"
import { Card, CardContent } from "@/components/ui/Card"
import { WithdrawForm } from "@/components/wallet/WithdrawForm"

export default function WithdrawPage() {
  const currentBalance = 2450.75 // Mock data

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      
      <div>
        <Link href="/personal" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Link>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Withdraw Funds</h1>
        <p className="text-sm text-slate-500 mt-1">Transfer money from your Paytraz wallet to your linked bank account.</p>
      </div>

      <Card>
        <CardContent className="p-6 sm:p-8">
          <WithdrawForm availableBalance={currentBalance} />
        </CardContent>
      </Card>

      <div className="text-center text-xs text-slate-400">
        <Clock className="h-4 w-4 mx-auto mb-2 opacity-50" />
        <p>Standard transfers process in 1-3 business days. Cutoff time is 5 PM EST.</p>
      </div>
    </div>
  )
}
