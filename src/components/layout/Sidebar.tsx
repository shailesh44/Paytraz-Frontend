"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  LayoutDashboard, 
  Wallet, 
  ArrowRightLeft, 
  ShieldCheck, 
  Store, 
  User, 
  Activity,
  LogOut,
  Settings
} from "lucide-react"

import { cn } from "@/lib/utils/formatters"

const navItems = [
  {
    title: "Personal",
    items: [
      { name: "Dashboard", href: "/personal", icon: LayoutDashboard },
      { name: "Wallet", href: "/personal/wallet", icon: Wallet },
      { name: "Transactions", href: "/personal/transactions", icon: ArrowRightLeft },
    ]
  },
  {
    title: "Escrow",
    items: [
      { name: "Active Escrows", href: "/escrow", icon: ShieldCheck },
    ]
  },
  {
    title: "Vendor",
    items: [
      { name: "Sales Dashboard", href: "/vendor", icon: Store },
      { name: "Developer API", href: "/vendor/api-settings", icon: Settings },
    ]
  },
  {
    title: "Account",
    items: [
      { name: "Profile", href: "/account/profile", icon: User },
      { name: "Activity Log", href: "/account/activity", icon: Activity },
    ]
  }
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="fixed inset-y-0 left-0 z-40 w-64 flex-col border-r bg-white px-4 py-8 flex">
      <div className="flex items-center gap-2 px-2 pb-8">
        <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center">
          <span className="text-white font-bold text-lg leading-none">P</span>
        </div>
        <span className="text-xl font-bold tracking-tight text-slate-900">Paytraz</span>
      </div>

      <div className="flex flex-1 flex-col gap-6 overflow-y-auto">
        {navItems.map((group) => (
          <div key={group.title} className="flex flex-col gap-1">
            <h4 className="px-2 text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
              {group.title}
            </h4>
            {group.items.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
              const Icon = item.icon
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-2 py-2 text-sm font-medium transition-colors hover:bg-slate-100",
                    isActive 
                      ? "bg-blue-50 text-blue-700 hover:bg-blue-50" 
                      : "text-slate-600 hover:text-slate-900"
                  )}
                >
                  <Icon className={cn("h-4 w-4", isActive ? "text-blue-700" : "text-slate-400")} />
                  {item.name}
                </Link>
              )
            })}
          </div>
        ))}
      </div>

      <div className="mt-auto border-t pt-4">
        <button className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900">
          <LogOut className="h-4 w-4 text-slate-400" />
          Log out
        </button>
      </div>
    </aside>
  )
}
