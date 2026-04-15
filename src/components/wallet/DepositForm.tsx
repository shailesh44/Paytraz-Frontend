"use client"

import { useState } from "react"
import { CreditCard, Landmark, Plus, Loader2 } from "lucide-react"
import { Input } from "@/components/ui/Input"
import { Button } from "@/components/ui/Button"

export function DepositForm() {
  const [method, setMethod] = useState<"card" | "bank">("card")
  const [isLoading, setIsLoading] = useState(false)
  const [amount, setAmount] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      alert("Funds successfully deposited to your Paytraz wallet!")
      setAmount("")
    }, 1500)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      
      {/* Amount Input */}
      <div>
        <label className="text-sm font-medium text-slate-700 block mb-2">Deposit Amount</label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-medium">$</span>
          <Input 
            type="number" 
            placeholder="0.00" 
            min="10" 
            step="0.01" 
            className="pl-8 text-lg font-semibold h-12"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
        </div>
        <div className="flex gap-2 mt-3">
          {[50, 100, 250, 500].map(val => (
            <button 
              key={val}
              type="button"
              onClick={() => setAmount(val.toString())}
              className="px-3 py-1.5 rounded-md border border-slate-200 text-sm font-medium text-slate-600 hover:border-blue-600 hover:text-blue-600 hover:bg-blue-50 transition-colors"
            >
              +${val}
            </button>
          ))}
        </div>
      </div>

      {/* Funding Source */}
      <div>
        <label className="text-sm font-medium text-slate-700 block mb-3">Funding Source</label>
        <div className="grid grid-cols-2 gap-4">
          <button 
            type="button"
            onClick={() => setMethod("card")}
            className={`flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all ${
              method === "card" ? "border-blue-600 bg-blue-50" : "border-slate-200 hover:border-slate-300"
            }`}
          >
            <div className={`h-10 w-10 rounded-full flex items-center justify-center ${method === "card" ? "bg-blue-200" : "bg-slate-100"}`}>
              <CreditCard className={`h-5 w-5 ${method === "card" ? "text-blue-700" : "text-slate-600"}`} />
            </div>
            <div>
              <p className="font-semibold text-slate-900 text-sm">Credit Card</p>
              <p className="text-xs text-slate-500">Instant transfer (2.9% fee)</p>
            </div>
          </button>

          <button 
            type="button"
            onClick={() => setMethod("bank")}
            className={`flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all ${
              method === "bank" ? "border-blue-600 bg-blue-50" : "border-slate-200 hover:border-slate-300"
            }`}
          >
            <div className={`h-10 w-10 rounded-full flex items-center justify-center ${method === "bank" ? "bg-blue-200" : "bg-slate-100"}`}>
              <Landmark className={`h-5 w-5 ${method === "bank" ? "text-blue-700" : "text-slate-600"}`} />
            </div>
            <div>
              <p className="font-semibold text-slate-900 text-sm">Bank Account</p>
              <p className="text-xs text-slate-500">1-3 business days (Free)</p>
            </div>
          </button>
        </div>
      </div>

      {/* Saved Methods (Mock) */}
      {method === "card" && (
        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 flex justify-between items-center animate-in fade-in cursor-pointer hover:bg-slate-100 transition-colors">
          <div className="flex items-center gap-3">
            <div className="h-8 w-12 bg-slate-200 rounded shrink-0 flex items-center justify-center">
              <span className="text-[10px] font-bold text-slate-500">VISA</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">Chase Sapphire •••• 4242</p>
              <p className="text-xs text-slate-500">Expires 12/26</p>
            </div>
          </div>
          <div className="h-4 w-4 rounded-full border-4 border-blue-600"></div>
        </div>
      )}

      {method === "bank" && (
        <button type="button" className="w-full flex items-center justify-center gap-2 p-4 border-2 border-dashed border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:border-slate-300 hover:bg-slate-50 transition-colors animate-in fade-in">
          <Plus className="h-4 w-4" /> Link a Bank Account
        </button>
      )}

      {/* Submit */}
      <Button type="submit" size="lg" className="w-full h-12 text-base" disabled={isLoading || !amount || Number(amount) < 10}>
        {isLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Plus className="mr-2 h-5 w-5" />}
        {method === "card" ? "Deposit instantly" : "Initiate Transfer"}
      </Button>

    </form>
  )
}
