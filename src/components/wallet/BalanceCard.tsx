"use client"

import { Plus, ArrowUpRight, ArrowDownToLine, Eye, EyeOff } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { Card, CardContent, CardFooter } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"

interface BalanceCardProps {
  balance: number
  currency?: string
}

export function BalanceCard({ balance, currency = "USD" }: BalanceCardProps) {
  const [showBalance, setShowBalance] = useState(true)

  return (
    <Card className="bg-gradient-to-br from-blue-600 to-blue-800 text-white border-0 shadow-lg relative overflow-hidden">
      {/* Decorative background circle */}
      <div className="absolute top-0 right-0 -mr-8 -mt-8 w-48 h-48 rounded-full bg-white opacity-10 blur-2xl pointer-events-none"></div>
      
      <CardContent className="pt-8 pb-4 relative z-10">
        <div className="flex items-center justify-between mb-2">
          <p className="text-blue-100 font-medium tracking-wide text-sm uppercase">Available Balance</p>
          <button 
            onClick={() => setShowBalance(!showBalance)}
            className="text-blue-200 hover:text-white transition-colors"
          >
            {showBalance ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
        
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-medium text-blue-200">$</span>
          <h2 className="text-5xl font-extrabold tracking-tight">
            {showBalance 
              ? balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) 
              : "••••••"}
          </h2>
          <span className="text-xl font-medium text-blue-200 ml-1">{currency}</span>
        </div>
      </CardContent>

      <CardFooter className="bg-white/10 border-t border-white/10 gap-3 pt-4 pb-4">
        <Button asChild variant="secondary" className="w-full bg-white text-blue-900 border-0 hover:bg-blue-50">
          <Link href="/personal/wallet/deposit">
            <Plus className="mr-2 h-4 w-4 text-blue-600" />
            Add Funds
          </Link>
        </Button>
        <Button asChild variant="outline" className="w-full bg-transparent border-white/20 text-white hover:bg-white/10 hover:text-white">
          <Link href="/personal/wallet/send">
            <ArrowUpRight className="mr-2 h-4 w-4" />
            Send
          </Link>
        </Button>
        <Button asChild variant="outline" className="w-full sm:w-auto bg-transparent border-white/20 text-white hover:bg-white/10 hover:text-white px-3" aria-label="Withdraw">
          <Link href="/personal/wallet/withdraw">
            <ArrowDownToLine className="h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
