"use client"

import { useState } from "react"
import { Download, Filter, Search } from "lucide-react"

import { Input } from "@/components/ui/Input"
import { Button } from "@/components/ui/Button"
import { QuickTransactionTable } from "@/components/dashboard/QuickTransactionTable"

// Mock expanded data
const allTransactions = [
  { id: "1", type: "received" as const, title: "From John Doe", date: "Oct 24, 2023 2:45 PM", amount: 150.00, status: "completed" as const },
  { id: "2", type: "purchase" as const, title: "Netflix Subscription", date: "Oct 23, 2023 9:00 AM", amount: 15.99, status: "completed" as const },
  { id: "3", type: "sent" as const, title: "To Sarah Smith", date: "Oct 22, 2023 4:15 PM", amount: 50.00, status: "pending" as const },
  { id: "4", type: "deposit" as const, title: "Bank Transfer", date: "Oct 20, 2023 10:30 AM", amount: 1000.00, status: "completed" as const },
  { id: "5", type: "purchase" as const, title: "Amazon.com", date: "Oct 18, 2023 11:20 AM", amount: 45.50, status: "completed" as const },
  { id: "6", type: "sent" as const, title: "To Mike Johnson", date: "Oct 15, 2023 1:00 PM", amount: 200.00, status: "failed" as const },
  { id: "7", type: "received" as const, title: "Refund: TechStore", date: "Oct 10, 2023 3:45 PM", amount: 89.99, status: "completed" as const },
  { id: "8", type: "deposit" as const, title: "Direct Deposit (Employer)", date: "Oct 01, 2023 8:00 AM", amount: 3200.00, status: "completed" as const },
]

export default function TransactionsPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredTx = allTransactions.filter(tx => 
    tx.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    tx.status.includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6 max-w-5xl">

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Transaction History</h1>
          <p className="text-sm text-slate-500 mt-1">View, search, and download your past wallet activity.</p>
        </div>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export CSV
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input 
            placeholder="Search by name, status, or date..." 
            className="pl-9 w-full bg-white" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Button variant="outline" className="w-full sm:w-auto bg-white">
            <Filter className="mr-2 h-4 w-4 text-slate-500" />
            Filter
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <QuickTransactionTable transactions={filteredTx} />
        
        {/* Pagination summary (mock) */}
        <div className="p-4 border-t border-slate-100 flex items-center justify-between text-sm text-slate-500 bg-slate-50">
          <span>Showing 1 to {filteredTx.length} of {filteredTx.length} results</span>
          <div className="flex gap-1">
            <Button variant="outline" size="sm" disabled>Previous</Button>
            <Button variant="outline" size="sm" disabled>Next</Button>
          </div>
        </div>
      </div>

    </div>
  )
}
