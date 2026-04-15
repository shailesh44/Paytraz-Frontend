"use client"

import { useState } from "react"
import { CreditCard, Wallet, Bitcoin, Loader2, CheckCircle2, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"

interface PaymentMethodFormProps {
  amount: number
  onSuccess: () => void
}

type PaymentMethod = "card" | "wallet" | "crypto"

export function PaymentMethodForm({ amount, onSuccess }: PaymentMethodFormProps) {
  const [method, setMethod] = useState<PaymentMethod>("card")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Simulate payment processing delay
    setTimeout(() => {
      setIsLoading(false)
      onSuccess()
    }, 2000)
  }

  return (
    <div className="h-full flex flex-col justify-center">
      <h2 className="text-xl font-bold text-slate-900 mb-6">Payment Method</h2>
      
      <div className="grid grid-cols-3 gap-3 mb-8">
        <button 
          type="button"
          onClick={() => setMethod("card")}
          className={`flex flex-col items-center justify-center gap-2 p-4 rounded-xl border-2 transition-all ${
            method === "card" ? "border-blue-600 bg-blue-50 text-blue-700" : "border-slate-200 hover:border-slate-300 text-slate-600 bg-white"
          }`}
        >
          <CreditCard className="h-6 w-6" />
          <span className="text-xs font-medium">Card</span>
        </button>
        <button 
          type="button"
          onClick={() => setMethod("wallet")}
          className={`flex flex-col items-center justify-center gap-2 p-4 rounded-xl border-2 transition-all ${
            method === "wallet" ? "border-blue-600 bg-blue-50 text-blue-700" : "border-slate-200 hover:border-slate-300 text-slate-600 bg-white"
          }`}
        >
          <Wallet className="h-6 w-6" />
          <span className="text-xs font-medium">Paytraz</span>
        </button>
        <button 
          type="button"
          onClick={() => setMethod("crypto")}
          className={`flex flex-col items-center justify-center gap-2 p-4 rounded-xl border-2 transition-all ${
            method === "crypto" ? "border-blue-600 bg-blue-50 text-blue-700" : "border-slate-200 hover:border-slate-300 text-slate-600 bg-white"
          }`}
        >
          <Bitcoin className="h-6 w-6" />
          <span className="text-xs font-medium">Crypto</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {method === "card" && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">Card Information</label>
              <Input type="text" placeholder="1234 5678 9101 1121" required pattern="\d{16}" maxLength={16} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-700">Expiry</label>
                <Input type="text" placeholder="MM/YY" required maxLength={5} />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-slate-700">CVC</label>
                <Input type="text" placeholder="123" required maxLength={4} />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">Cardholder Name</label>
              <Input type="text" placeholder="Name on card" required />
            </div>
          </div>
        )}

        {method === "wallet" && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300 text-center py-6">
            <Wallet className="h-12 w-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-sm font-medium text-slate-900">Pay with your Paytraz Balance</h3>
            <p className="text-sm text-slate-500">You will be securely redirected to log in and confirm the transfer.</p>
          </div>
        )}

        {method === "crypto" && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300 p-6 bg-slate-50 border border-slate-200 rounded-xl text-center">
            <div className="bg-white p-2 rounded-lg inline-block shadow-sm mb-4">
              {/* Fake QR Code */}
              <div className="w-32 h-32 bg-[url('https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg')] bg-cover opacity-80" />
            </div>
            <p className="text-sm font-medium text-slate-900">Send exact amount to:</p>
            <p className="text-xs font-mono text-slate-500 bg-white p-2 border border-slate-200 rounded mt-2">0x71C...976F</p>
          </div>
        )}

        <Button type="submit" className="w-full h-12 text-base shadow-sm" disabled={isLoading || method === "crypto"}>
          {isLoading ? (
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          ) : method === "crypto" ? (
            "Awaiting Deposit..."
          ) : (
            `Pay $${amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}`
          )}
        </Button>
        <p className="text-center text-xs text-slate-400 mt-4 flex items-center justify-center gap-1">
          <ShieldCheck className="h-3 w-3" /> Securely encrypted by Paytraz
        </p>
      </form>
    </div>
  )
}
