"use client"

import { useState } from "react"
import { ShieldCheck, Loader2, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/Button"
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalTitle,
  ModalDescription,
  ModalFooter,
  ModalTrigger,
} from "@/components/ui/Modal"

interface ReleaseFundsModalProps {
  escrowId: string
  amount: number
  onRelease: () => void
}

export function ReleaseFundsModal({ escrowId, amount, onRelease }: ReleaseFundsModalProps) {
  const [open, setOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [agreed, setAgreed] = useState(false)

  const handleRelease = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!agreed) return
    
    setIsLoading(true)
    
    // Simulate API call to release escrow
    setTimeout(() => {
      setIsLoading(false)
      setOpen(false)
      onRelease()
    }, 1500)
  }

  return (
    <Modal open={open} onOpenChange={setOpen}>
      <ModalTrigger asChild>
        <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-sm" size="lg">
          <ShieldCheck className="mr-2 h-5 w-5" />
          Authorize Fund Release
        </Button>
      </ModalTrigger>
      <ModalContent className="sm:max-w-md">
        <ModalHeader>
          <ModalTitle>Release Escrow Funds</ModalTitle>
          <ModalDescription>
            You are about to release funds to the seller for transaction <strong>{escrowId}</strong>.
          </ModalDescription>
        </ModalHeader>
        
        <form onSubmit={handleRelease} className="space-y-6 py-2">
          
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 text-center">
            <span className="text-sm font-medium text-slate-500 uppercase tracking-wider">Amount to Release</span>
            <div className="text-4xl font-bold text-slate-900 mt-2">
              ${amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex gap-3 text-sm text-amber-800">
            <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
            <p>
              <strong>This action cannot be undone.</strong> By authorizing this release, you confirm that you have received the goods or services as described and are satisfied with the outcome.
            </p>
          </div>

          <div className="flex items-start gap-3 px-1">
            <input 
              id="confirm-release"
              type="checkbox" 
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-1 h-5 w-5 rounded border-slate-300 text-blue-600 focus:ring-blue-600" 
              required
            />
            <label htmlFor="confirm-release" className="text-sm text-slate-700 leading-snug cursor-pointer">
              I have inspected the delivery and authorize Paytraz to permanently transfer these funds to the seller.
            </label>
          </div>

          <ModalFooter className="pt-2">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={!agreed || isLoading} 
              className="bg-blue-600 hover:bg-blue-700 min-w-[140px]"
            >
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Release Funds
            </Button>
          </ModalFooter>
        </form>
      </ModalContent>
    </Modal>
  )
}
