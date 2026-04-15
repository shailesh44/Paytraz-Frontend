import { Bell, Search, UserCircle } from "lucide-react"

export function Topbar() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-white px-6 sm:gap-6 lg:px-8">
      
      <div className="relative flex-1 max-w-md hidden sm:block">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
        <input
          type="search"
          placeholder="Search transactions, escrows..."
          className="flex h-9 w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-1 pl-9 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-600 md:w-[300px] lg:w-[400px]"
        />
      </div>
      
      <div className="flex flex-1 items-center justify-end gap-4">
        <button className="relative rounded-full p-2 text-slate-500 hover:bg-slate-100 transition-colors">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 border-2 border-white"></span>
          <span className="sr-only">Notifications</span>
        </button>
        
        <div className="flex items-center gap-3 border-l pl-4">
          <div className="hidden flex-col items-end text-sm sm:flex">
            <span className="font-medium text-slate-900">Admin User</span>
            <span className="text-xs text-slate-500">Premium Account</span>
          </div>
          <button className="h-9 w-9 rounded-full overflow-hidden bg-slate-100 flex items-center justify-center text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2">
            <UserCircle className="h-full w-full opacity-50" />
            <span className="sr-only">User menu</span>
          </button>
        </div>
      </div>
    </header>
  )
}
