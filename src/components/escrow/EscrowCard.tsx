"use client"

import Link from "next/link"
import { ShieldCheck, Clock, CheckCircle2, AlertTriangle, ArrowRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/Card"
import { Badge } from "@/components/ui/Badge"

export type EscrowStatus = "pending" | "in_transit" | "delivered" | "disputed" | "released"

interface EscrowCardProps {
  id: string;
  title: string;
  buyer: string;
  amount: number;
  date: string;
  status: EscrowStatus;
}

const statusConfig = {
  pending: { label: "Awaiting Action", color: "warning", icon: Clock },
  in_transit: { label: "In Transit", color: "default", icon: ArrowRight },
  delivered: { label: "Delivered", color: "success", icon: CheckCircle2 },
  disputed: { label: "Disputed", color: "destructive", icon: AlertTriangle },
  released: { label: "Funds Released", color: "secondary", icon: ShieldCheck },
} as const

export function EscrowCard({ id, title, buyer, amount, date, status }: EscrowCardProps) {
  const config = statusConfig[status]
  const StatusIcon = config.icon

  return (
    <Link href={`/escrow/${id}`}>
      <Card className="hover:shadow-md transition-shadow cursor-pointer border-slate-200">
        <CardContent className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          
          <div className="flex items-start gap-4">
            <div className="hidden sm:flex h-12 w-12 rounded-full bg-slate-100 items-center justify-center shrink-0">
              <ShieldCheck className="h-6 w-6 text-slate-600" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 truncate max-w-[200px] sm:max-w-xs">{title}</h3>
              <p className="text-sm text-slate-500 mt-1">Buyer: {buyer}</p>
              <div className="flex items-center gap-2 mt-2 text-xs text-slate-400">
                <span>ID: {id}</span>
                <span>•</span>
                <span>{date}</span>
              </div>
            </div>
          </div>

          <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 border-t sm:border-0 pt-4 sm:pt-0 border-slate-100">
            <div className="text-xl font-bold text-slate-900">
              ${amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </div>
            <Badge variant={config.color as any} className="flex gap-1.5 items-center">
              <StatusIcon className="h-3 w-3" />
              {config.label}
            </Badge>
          </div>

        </CardContent>
      </Card>
    </Link>
  )
}
