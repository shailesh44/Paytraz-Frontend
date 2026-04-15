"use client"

import { useState } from "react"
import { Bitcoin, Loader2, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalTitle,
  ModalDescription,
  ModalFooter,
  ModalTrigger,
} from "@/components/ui/Modal"

export function CryptoConvertModal() {
  const [open, setOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [amount, setAmount] = useState<string>("1000")

  const handleConvert = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    setTimeout(() => {
      setIsLoading(false)
      setOpen(false)
    }, 1500)
  }

  // Mock exchange rate
  const cryptoAmount = (parseFloat(amount || "0") * 0.998).toFixed(2)

  return (
    <Modal open={open} onOpenChange={setOpen}>
      <ModalTrigger asChild>
        <Button className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white">
          <Bitcoin className="mr-2 h-4 w-4 text-amber-500" />
          Convert to Crypto (USDT)
        </Button>
      </ModalTrigger>
      <ModalContent className="sm:max-w-md">
        <ModalHeader>
          <ModalTitle>Convert to Stablecoin</ModalTitle>
          <ModalDescription>
            Instantly convert your fiat balance to USDT and send it to your crypto wallet.
          </ModalDescription>
        </ModalHeader>
        
        <form onSubmit={handleConvert} className="space-y-6 py-4">
          
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1 space-y-2">
              <label className="text-xs font-semibold uppercase text-slate-500">You Send (USD)</label>
              <Input 
                type="number" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="font-medium text-lg h-12"
                min="10"
                required
              />
            </div>
            
            <div className="flex flex-col justify-end h-full pt-6">
              <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center">
                <ArrowRight className="h-5 w-5 text-slate-400" />
              </div>
            </div>
            
            <div className="flex-1 space-y-2">
              <label className="text-xs font-semibold uppercase text-slate-500">You Receive (USDT)</label>
              <div className="flex h-12 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 items-center">
                <span className="font-medium text-lg text-slate-900">{cryptoAmount}</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Destination Wallet Address (ERC-20)</label>
            <Input 
              type="text" 
              placeholder="0x..." 
              required
              className="font-mono text-sm"
            />
            <p className="text-[11px] text-amber-600 bg-amber-50 p-2 rounded border border-amber-100 mt-2">
              ⚠️ Please ensure your wallet supports ERC-20 USDT. Transfers to unsupported networks will be lost.
            </p>
          </div>

          <ModalFooter className="pt-4">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading} className="bg-slate-900 hover:bg-slate-800 text-white">
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Execute Conversion
            </Button>
          </ModalFooter>
        </form>
      </ModalContent>
    </Modal>
  )
}
