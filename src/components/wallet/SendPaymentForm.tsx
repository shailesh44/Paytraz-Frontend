"use client"

import { useState } from "react"
import { Send, User, CheckCircle2, Loader2, ArrowRight } from "lucide-react"
import { Input } from "@/components/ui/Input"
import { Button } from "@/components/ui/Button"

interface SendPaymentFormProps {
  availableBalance: number
}

export function SendPaymentForm({ availableBalance }: SendPaymentFormProps) {
  const [recipient, setRecipient] = useState("")
  const [amount, setAmount] = useState("")
  const [note, setNote] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      setIsSuccess(true)
    }, 1500)
  }

  const resetForm = () => {
    setIsSuccess(false)
    setRecipient("")
    setAmount("")
    setNote("")
  }

  if (isSuccess) {
    return (
      <div className="text-center py-6 animate-in fade-in zoom-in-95 duration-500">
        <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="h-8 w-8 text-emerald-600" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Payment Sent!</h2>
        <p className="text-slate-500 mb-8 max-w-sm mx-auto">
          You successfully sent <strong>${Number(amount).toLocaleString(undefined, { minimumFractionDigits: 2 })}</strong> to <strong>{recipient}</strong>.
        </p>
        <Button onClick={resetForm} variant="outline" className="min-w-[200px]">
          Send Another Payment <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      
      {/* Recipient */}
      <div>
        <label className="text-sm font-medium text-slate-700 block mb-2">Send To</label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2">
            <User className="h-4 w-4 text-slate-400" />
          </span>
          <Input 
            type="text" 
            placeholder="Email, Phone, or @PaytrazTag" 
            className="pl-10 h-12"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            required
          />
        </div>
      </div>

      {/* Amount and Note */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-5">
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-medium text-slate-700">Amount</label>
            <span className="text-xs text-slate-500">Balance: ${availableBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
          </div>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-medium">$</span>
            <Input 
              type="number" 
              placeholder="0.00" 
              className="pl-8 text-2xl font-bold h-16 bg-white border-transparent shadow-sm"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="1"
              max={availableBalance}
              step="0.01"
              required
            />
          </div>
          {Number(amount) > availableBalance && (
            <p className="text-xs text-red-500 font-medium mt-2">Amount exceeds available balance.</p>
          )}
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700 block mb-2">What's this for? (Optional)</label>
          <Input 
            type="text" 
            placeholder="Dinner, rent, etc..." 
            className="bg-white border-transparent shadow-sm"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </div>
      </div>

      {/* Submit */}
      <Button 
        type="submit" 
        size="lg" 
        className="w-full h-12 text-base font-medium shadow-sm"
        disabled={isLoading || !recipient || !amount || Number(amount) <= 0 || Number(amount) > availableBalance}
      >
        {isLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Send className="mr-2 h-5 w-5" />}
        Send Securely
      </Button>

    </form>
  )
}
