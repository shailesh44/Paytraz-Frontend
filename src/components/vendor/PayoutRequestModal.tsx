"use client"

import { useState } from "react"
import { Building2, Loader2 } from "lucide-react"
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

export function PayoutRequestModal() {
  const [open, setOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleRequest = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Simulate API call to request payout
    setTimeout(() => {
      setIsLoading(false)
      setOpen(false)
    }, 1500)
  }

  return (
    <Modal open={open} onOpenChange={setOpen}>
      <ModalTrigger asChild>
        <Button className="w-full sm:w-auto" variant="outline">
          <Building2 className="mr-2 h-4 w-4 text-slate-500" />
          Request Bank Payout
        </Button>
      </ModalTrigger>
      <ModalContent className="sm:max-w-md">
        <ModalHeader>
          <ModalTitle>Request Payout</ModalTitle>
          <ModalDescription>
            Transfer available funds directly to your linked bank account. Standard processing takes 1-2 business days.
          </ModalDescription>
        </ModalHeader>
        
        <form onSubmit={handleRequest} className="space-y-4 py-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Select Bank Account</label>
            <div className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 bg-slate-50 cursor-pointer hover:border-blue-600 transition-colors">
              <div className="h-10 w-10 bg-white rounded-md border flex items-center justify-center">
                <Building2 className="h-5 w-5 text-slate-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-slate-900">JPMorgan Chase</p>
                <p className="text-xs text-slate-500">Checking •••• 1234</p>
              </div>
              <div className="h-4 w-4 rounded-full border-4 border-blue-600 bg-white"></div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Amount (USD)</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 font-medium">$</span>
              <Input 
                type="number" 
                placeholder="0.00" 
                className="pl-8 font-medium text-lg"
                defaultValue="4500.00"
                min="10"
                step="0.01"
                required
              />
            </div>
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>Available: $8,780.00</span>
              <span>Fee: $0.00</span>
            </div>
          </div>

          <ModalFooter className="pt-4">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Confirm Payout
            </Button>
          </ModalFooter>
        </form>
      </ModalContent>
    </Modal>
  )
}
