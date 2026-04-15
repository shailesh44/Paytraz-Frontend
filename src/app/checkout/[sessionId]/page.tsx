"use client"

import { useState } from "react"
import Link from "next/link"
import { CheckCircle2, ArrowRight } from "lucide-react"

import { CheckoutSummary } from "@/components/checkout/CheckoutSummary"
import { PaymentMethodForm } from "@/components/checkout/PaymentMethodForm"
import { Button } from "@/components/ui/Button"

export default function CheckoutSessionPage() {
  const [isEscrowEnabled, setIsEscrowEnabled] = useState(true)
  const [isSuccess, setIsSuccess] = useState(false)

  // Mock checkout session data
  const sessionData = {
    merchantName: "Horology House LLC",
    itemTitle: "Vintage Rolex Submariner (1989)",
    itemDescription: "Excellent condition, original box and papers included. Ref 16800. Serial 9M++++++.",
    basePrice: 8500.00,
    fees: 25.00,
  }

  const totalAmount = sessionData.basePrice + sessionData.fees + (isEscrowEnabled ? sessionData.basePrice * 0.015 : 0)

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl border border-slate-100 p-8 text-center animate-in zoom-in-95 duration-500">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="h-8 w-8 text-emerald-600" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Payment Successful!</h1>
          <p className="text-slate-500 mb-8">
            Your payment of <strong>${totalAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</strong> to {sessionData.merchantName} has been processed securely.
            {isEscrowEnabled && " Funds are now held in escrow."}
          </p>
          
          <div className="bg-slate-50 border border-slate-100 rounded-lg p-4 text-sm text-left mb-8 space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-500">Receipt ID</span>
              <span className="font-mono text-slate-900">RC-9982-3XX</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Date</span>
              <span className="text-slate-900">{new Date().toLocaleDateString()}</span>
            </div>
          </div>

          <Button asChild className="w-full">
            <Link href="/">
              Return to Merchant <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      
      {/* Minimal Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center shadow-sm">
              <span className="text-white font-bold text-lg leading-none">P</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">Paytraz Checkout</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
            
            {/* Left Side: Summary Panel */}
            <div className="bg-slate-50 p-6 sm:p-10 lg:pl-12 lg:pr-10 border-b lg:border-b-0 lg:border-r border-slate-200">
              <CheckoutSummary 
                merchantName={sessionData.merchantName}
                itemTitle={sessionData.itemTitle}
                itemDescription={sessionData.itemDescription}
                price={sessionData.basePrice}
                fees={sessionData.fees}
                isEscrowEnabled={isEscrowEnabled}
                onToggleEscrow={setIsEscrowEnabled}
              />
            </div>

            {/* Right Side: Payment Form */}
            <div className="p-6 sm:p-10 lg:pr-12 lg:pl-10">
              <PaymentMethodForm 
                amount={totalAmount} 
                onSuccess={() => setIsSuccess(true)} 
              />
            </div>

          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-slate-400">
          Powered securely by <strong className="text-slate-500">Paytraz</strong>. All rights reserved.
        </div>
      </main>

    </div>
  )
}
