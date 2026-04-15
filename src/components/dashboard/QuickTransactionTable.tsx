"use client"

import { ArrowUpRight, ArrowDownLeft, Store, RefreshCcw } from "lucide-react"
import { Badge } from "@/components/ui/Badge"

type TransactionType = "sent" | "received" | "deposit" | "purchase"

interface Transaction {
  id: string
  type: TransactionType
  title: string
  date: string
  amount: number
  status: "completed" | "pending" | "failed"
}

interface QuickTransactionTableProps {
  transactions: Transaction[]
}

const typeConfig = {
  sent: { icon: ArrowUpRight, color: "text-slate-600", bg: "bg-slate-100" },
  received: { icon: ArrowDownLeft, color: "text-emerald-600", bg: "bg-emerald-100" },
  deposit: { icon: RefreshCcw, color: "text-blue-600", bg: "bg-blue-100" },
  purchase: { icon: Store, color: "text-purple-600", bg: "bg-purple-100" },
}

export function QuickTransactionTable({ transactions }: QuickTransactionTableProps) {
  return (
    <div className="w-full overflow-hidden rounded-lg border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left whitespace-nowrap">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 font-medium text-slate-500 w-full sm:w-auto">Transaction</th>
              <th className="px-6 py-4 font-medium text-slate-500 hidden sm:table-cell">Date</th>
              <th className="px-6 py-4 font-medium text-slate-500 hidden md:table-cell">Status</th>
              <th className="px-6 py-4 font-medium text-slate-500 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {transactions.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-8 text-center text-slate-500">
                  No recent transactions found.
                </td>
              </tr>
            ) : (
              transactions.map((tx) => {
                const config = typeConfig[tx.type]
                const Icon = config.icon
                const isNegative = tx.type === "sent" || tx.type === "purchase"

                return (
                  <tr key={tx.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className={`h-10 w-10 rounded-full flex items-center justify-center shrink-0 ${config.bg}`}>
                          <Icon className={`h-5 w-5 ${config.color}`} />
                        </div>
                        <div>
                          <p className="font-medium text-slate-900 truncate max-w-[150px] sm:max-w-xs">{tx.title}</p>
                          <p className="text-xs text-slate-500 sm:hidden mt-0.5">{tx.date}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-500 hidden sm:table-cell">
                      {tx.date}
                    </td>
                    <td className="px-6 py-4 hidden md:table-cell">
                      <Badge 
                        variant={tx.status === "completed" ? "success" : tx.status === "pending" ? "warning" : "destructive"}
                      >
                        {tx.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex flex-col items-end">
                        <span className={`font-medium ${isNegative ? "text-slate-900" : "text-emerald-600"}`}>
                          {isNegative ? "-" : "+"}${Math.abs(tx.amount).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </span>
                        {/* Show status on strictly mobile since column is hidden */}
                        <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider md:hidden mt-1">
                          {tx.status}
                        </span>
                      </div>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
