import Link from "next/link"
import { ArrowLeft, Landmark } from "lucide-react"
import { Card, CardContent } from "@/components/ui/Card"
import { DepositForm } from "@/components/wallet/DepositForm"

export default function DepositPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      
      <div>
        <Link href="/personal" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Link>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Add Funds</h1>
        <p className="text-sm text-slate-500 mt-1">Deposit money into your Paytraz wallet to send payments instantly.</p>
      </div>

      <Card>
        <CardContent className="p-6 sm:p-8">
          <DepositForm />
        </CardContent>
      </Card>

      <div className="text-center text-xs text-slate-400">
        <Landmark className="h-4 w-4 mx-auto mb-2 opacity-50" />
        <p>Your funds are FDIC insured through our banking partners.</p>
      </div>
    </div>
  )
}
