"use client"

import { useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ArrowLeft, Clock, ShieldCheck, Truck, MessageSquare, AlertTriangle, FileText } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card"
import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { EscrowTimeline } from "@/components/escrow/EscrowTimeline"
import { ReleaseFundsModal } from "@/components/escrow/ReleaseFundsModal"

export default function EscrowDetailsPage() {
  const params = useParams()
  const escrowId = typeof params?.id === 'string' ? params.id : "ESC-7741-9BZ"
  const [released, setReleased] = useState(false)

  // Mock data for the detailed view
  const escrowData = {
    id: escrowId,
    title: "Vintage Rolex Submariner (1989)",
    amount: 8500.00,
    buyer: "Michael Chang",
    seller: "Horology House LLC",
    created: "Oct 22, 2023",
    status: released ? "released" : "delivered",
    inspectionPeriod: "3 Days",
    terms: "Watch must be in exact condition as pictured. Original box and papers must be included. Authenticity guarantee.",
  }

  const timelineSteps = [
    {
      id: "1",
      title: "Agreement Created",
      description: "Terms accepted by both parties.",
      date: "Oct 22, 10:45 AM",
      status: "completed" as const,
      icon: FileText
    },
    {
      id: "2",
      title: "Funds Secured",
      description: "Buyer deposited $8,500.00 into Paytraz Escrow.",
      date: "Oct 22, 11:15 AM",
      status: "completed" as const,
      icon: ShieldCheck
    },
    {
      id: "3",
      title: "Shipped",
      description: "Seller provided tracking details (FedEx: 1234567890).",
      date: "Oct 23, 09:00 AM",
      status: "completed" as const,
      icon: Truck
    },
    {
      id: "4",
      title: "Delivered & Inspiring",
      description: "Item marked as delivered. 3-day inspection period began.",
      date: "Oct 24, 02:30 PM",
      status: released ? "completed" : "current" as const,
      icon: Clock
    },
    {
      id: "5",
      title: "Funds Released",
      description: "Payment transferred to Seller.",
      date: released ? "Just now" : undefined,
      status: released ? "completed" : "upcoming" as const,
      icon: ShieldCheck
    }
  ]

  return (
    <div className="space-y-6 max-w-5xl mb-12">
      
      {/* Back navigation */}
      <div>
        <Link href="/escrow" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Escrows
        </Link>
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">{escrowData.title}</h1>
            {released ? (
              <Badge variant="secondary">Funds Released</Badge>
            ) : (
              <Badge variant="success">Delivered</Badge>
            )}
          </div>
          <p className="text-sm text-slate-500 font-mono">ID: {escrowData.id}</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-1">Escrow Amount</p>
          <div className="text-3xl font-bold text-slate-900">
            ${escrowData.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Details & Actions */}
        <div className="lg:col-span-2 space-y-6">
          
          <Card>
            <CardHeader>
              <CardTitle>Transaction Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-y-6 gap-x-4 text-sm">
                <div>
                  <dt className="text-slate-500 mb-1">Buyer</dt>
                  <dd className="font-medium text-slate-900">{escrowData.buyer}</dd>
                </div>
                <div>
                  <dt className="text-slate-500 mb-1">Seller</dt>
                  <dd className="font-medium text-slate-900">{escrowData.seller}</dd>
                </div>
                <div>
                  <dt className="text-slate-500 mb-1">Started On</dt>
                  <dd className="font-medium text-slate-900">{escrowData.created}</dd>
                </div>
                <div>
                  <dt className="text-slate-500 mb-1">Inspection Period</dt>
                  <dd className="font-medium text-slate-900">{escrowData.inspectionPeriod}</dd>
                </div>
              </div>

              <div>
                <dt className="text-sm text-slate-500 mb-2">Agreed Terms</dt>
                <dd className="text-sm bg-slate-50 border border-slate-100 p-4 rounded-lg text-slate-700 leading-relaxed">
                  {escrowData.terms}
                </dd>
              </div>
            </CardContent>
          </Card>

          {/* Action Area */}
          {!released && (
            <Card className="border-blue-200 shadow-sm">
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                  <div>
                    <h3 className="font-bold text-slate-900 flex items-center gap-2">
                      <Clock className="h-5 w-5 text-blue-600" />
                      Inspection Period Active
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      The item is marked as delivered. Please inspect the goods and authorize the release of funds to the seller.
                    </p>
                  </div>
                  <div className="w-full sm:w-auto shrink-0 flex flex-col gap-2">
                    <ReleaseFundsModal 
                      escrowId={escrowData.id} 
                      amount={escrowData.amount} 
                      onRelease={() => setReleased(true)} 
                    />
                    <Button variant="outline" className="text-amber-600 border-amber-200 hover:bg-amber-50">
                      <AlertTriangle className="mr-2 h-4 w-4" />
                      Open Dispute
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {released && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 flex flex-col items-center justify-center text-center">
              <div className="h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center mb-3">
                <ShieldCheck className="h-6 w-6 text-emerald-600" />
              </div>
              <h3 className="font-bold text-emerald-900 text-lg">Transaction Complete</h3>
              <p className="text-sm text-emerald-700 mt-1 max-w-md">
                Funds have been permanently released to the seller. Thank you for using Paytraz Escrow for a secure transfer.
              </p>
            </div>
          )}

        </div>

        {/* Right Column: Timeline & Chat */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <EscrowTimeline steps={timelineSteps as any} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Messages</CardTitle>
              <CardDescription>Contact the other party</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center py-6 text-center">
              <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center mb-3">
                <MessageSquare className="h-5 w-5 text-slate-400" />
              </div>
              <p className="text-sm text-slate-500 mb-4">No messages yet.</p>
              <Button variant="secondary" size="sm">Start Conversation</Button>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  )
}
