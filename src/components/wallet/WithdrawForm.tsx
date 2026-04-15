"use client"

import { useState } from "react"
import { Landmark, ArrowUpRight, Loader2, Info } from "lucide-react"
import { Input } from "@/components/ui/Input"
import { Button } from "@/components/ui/Button"

interface WithdrawFormProps {
  availableBalance: number
}

export function WithdrawForm({ availableBalance }: WithdrawFormProps) {
  const [amount, setAmount] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      alert(`Successfully submitted withdrawal request for $${amount}`)
      setAmount("")
    }, 1500)
  }

  const setMax = () => setAmount(availableBalance.toString())

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      
      {/* Available Balance */}
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex justify-between items-center text-blue-900">
        <span className="text-sm font-medium">Available to Withdraw</span>
        <span className="text-xl font-bold">${availableBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
      </div>

      {/* Amount Input */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-sm font-medium text-slate-700">Withdraw Amount</label>
          <button type="button" onClick={setMax} className="text-xs font-semibold text-blue-600 hover:text-blue-800">
            Withdraw All
          </button>
        </div>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-medium">$</span>
          <Input 
            type="number" 
            placeholder="0.00" 
            max={availableBalance}
            step="0.01"
            className="pl-8 text-lg font-semibold h-12"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
        </div>
      </div>

      {/* Destination */}
      <div>
        <label className="text-sm font-medium text-slate-700 block mb-3">Destination Account</label>
        
        <div className="bg-white border-2 border-slate-200 rounded-xl p-4 flex justify-between items-center cursor-pointer hover:border-slate-300 transition-colors">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-slate-100 rounded-full flex items-center justify-center shrink-0">
              <Landmark className="h-5 w-5 text-slate-600" />
            </div>
            <div>
              <p className="font-semibold text-slate-900 text-sm">JPMorgan Chase</p>
              <p className="text-xs text-slate-500">Checking •••• 9812</p>
            </div>
          </div>
          <div className="h-4 w-4 rounded-full border-4 border-blue-600"></div>
        </div>
      </div>

      {/* Info Notice */}
      <div className="flex gap-2 items-start text-xs text-slate-500 bg-slate-50 p-3 rounded-lg border border-slate-200">
        <Info className="h-4 w-4 shrink-0 text-slate-400 mt-0.5" />
        <p>
          Standard withdrawals take 1-3 business days to appear in your bank account. There are no fees for standard withdrawals.
        </p>
      </div>

      {/* Submit */}
      <Button 
        type="submit" 
        size="lg" 
        className="w-full h-12 text-base shadow-sm"
        disabled={isLoading || !amount || Number(amount) <= 0 || Number(amount) > availableBalance}
      >
        {isLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <ArrowUpRight className="mr-2 h-5 w-5" />}
        Withdraw Funds
      </Button>

    </form>
  )
}
