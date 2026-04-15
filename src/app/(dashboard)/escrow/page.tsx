import { ShieldCheck, Plus, Search, Filter } from "lucide-react"

import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { EscrowCard, EscrowStatus } from "@/components/escrow/EscrowCard"

// Mock data
const escrows = [
  {
    id: "ESC-8923-14A",
    title: "Freelance Web Development - Milestone 1",
    buyer: "Alice Johnson",
    amount: 1250.00,
    date: "Oct 24, 2023",
    status: "in_transit" as EscrowStatus,
  },
  {
    id: "ESC-7741-9BZ",
    title: "Vintage Rolex Submariner (1989)",
    buyer: "Michael Chang",
    amount: 8500.00,
    date: "Oct 22, 2023",
    status: "delivered" as EscrowStatus,
  },
  {
    id: "ESC-3392-5XC",
    title: "Domain Name Transfer: paytraz.io",
    buyer: "Tech Ventures LLC",
    amount: 450.00,
    date: "Oct 20, 2023",
    status: "pending" as EscrowStatus,
  },
  {
    id: "ESC-1104-2RQ",
    title: "Custom Shopify Theme Design",
    buyer: "Sarah Williams",
    amount: 3200.00,
    date: "Oct 15, 2023",
    status: "disputed" as EscrowStatus,
  },
  {
    id: "ESC-0984-7TK",
    title: "Wholesale Electronics Bulk Order",
    buyer: "Global Retailers Inc",
    amount: 14500.00,
    date: "Oct 10, 2023",
    status: "released" as EscrowStatus,
  },
]

export default function EscrowDashboardPage() {
  return (
    <div className="space-y-6 max-w-5xl">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Escrow Dashboard</h1>
          <p className="text-sm text-slate-500 mt-1">Manage and track your secure transactions holding funds.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Escrow
          </Button>
        </div>
      </div>

      {/* Trust Banner */}
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 flex items-start sm:items-center gap-4">
        <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
          <ShieldCheck className="h-5 w-5 text-blue-600" />
        </div>
        <div>
          <h3 className="font-semibold text-blue-900">Protected by Paytraz Escrow</h3>
          <p className="text-sm text-blue-800 mt-1">
            Funds are securely held in our vault until all terms of the agreement are met by both parties. 
            Disputes are handled by our dedicated moderation team.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input placeholder="Search by ID, Title, or Buyer..." className="pl-9 w-full" />
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Button variant="outline" className="w-full sm:w-auto">
            <Filter className="mr-2 h-4 w-4 text-slate-500" />
            Status: All
          </Button>
        </div>
      </div>

      {/* List */}
      <div className="space-y-3">
        {escrows.map((escrow) => (
          <EscrowCard key={escrow.id} {...escrow} />
        ))}
      </div>

    </div>
  )
}
