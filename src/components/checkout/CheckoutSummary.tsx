"use client"

import Image from "next/image"
import { ShieldCheck, ShoppingBag, Info } from "lucide-react"

interface CheckoutSummaryProps {
  merchantName: string
  itemTitle: string
  itemDescription: string
  price: number
  fees: number
  isEscrowEnabled: boolean
  onToggleEscrow: (enabled: boolean) => void
}

export function CheckoutSummary({
  merchantName,
  itemTitle,
  itemDescription,
  price,
  fees,
  isEscrowEnabled,
  onToggleEscrow
}: CheckoutSummaryProps) {
  const total = price + fees + (isEscrowEnabled ? price * 0.015 : 0) // 1.5% escrow fee

  return (
    <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 h-full">
      <div className="flex items-center gap-3 mb-8">
        <div className="h-10 w-10 bg-slate-200 rounded-full flex items-center justify-center overflow-hidden">
          <ShoppingBag className="h-5 w-5 text-slate-500" />
        </div>
        <div>
          <p className="text-sm font-medium text-slate-500">Paying</p>
          <p className="font-semibold text-slate-900">{merchantName}</p>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-bold text-slate-900 mb-2">{itemTitle}</h2>
        <p className="text-sm text-slate-500 leading-relaxed">{itemDescription}</p>
      </div>

      <div className="space-y-4 text-sm mb-8 pb-8 border-b border-slate-200">
        <div className="flex justify-between items-center text-slate-600">
          <span>Subtotal</span>
          <span className="font-medium text-slate-900">${price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
        </div>
        <div className="flex justify-between items-center text-slate-600">
          <span>Processing Fee</span>
          <span className="font-medium text-slate-900">${fees.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
        </div>
      </div>

      <div className="mb-8 p-4 bg-white border border-slate-200 rounded-xl">
        <div className="flex items-start justify-between">
          <div className="flex gap-3">
            <ShieldCheck className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-slate-900 leading-snug">Paytraz Escrow Protection</p>
              <p className="text-sm text-slate-500 mt-1">Funds are held securely until you receive and approve the item. (+1.5% fee)</p>
            </div>
          </div>
          
          <label className="relative inline-flex items-center cursor-pointer ml-4">
            <input 
              type="checkbox" 
              className="sr-only peer" 
              checked={isEscrowEnabled}
              onChange={(e) => onToggleEscrow(e.target.checked)}
            />
            <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
          </label>
        </div>
        
        {isEscrowEnabled && (
          <div className="mt-3 text-sm flex justify-between items-center text-blue-800 bg-blue-50 p-2 rounded">
            <span className="flex items-center gap-1"><Info className="h-3 w-3" /> Escrow Fee</span>
            <span className="font-medium">${(price * 0.015).toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
          </div>
        )}
      </div>

      <div className="flex justify-between items-end">
        <span className="text-base font-medium text-slate-700">Total Due</span>
        <span className="text-3xl font-bold text-slate-900">${total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
      </div>
    </div>
  )
}
