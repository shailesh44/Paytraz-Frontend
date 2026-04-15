import { SignupForm } from "@/components/auth/SignupForm"
import Link from "next/link"

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Decorative background blurs matching landing page */}
      <div className="absolute inset-x-0 top-0 -z-10 transform-gpu overflow-hidden blur-3xl" aria-hidden="true">
        <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-blue-100 to-blue-300 opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"></div>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-xl flex flex-col items-center mb-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-10 w-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-sm">
            <span className="text-white font-bold text-2xl leading-none">P</span>
          </div>
          <span className="text-2xl font-bold tracking-tight text-slate-900">Paytraz</span>
        </Link>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-xl px-4">
        <SignupForm />
      </div>

      <div className="mt-8 text-center sm:mx-auto sm:w-full sm:max-w-xl">
        <div className="flex items-center justify-center gap-4 text-sm text-slate-500">
          <Link href="/help" className="hover:text-slate-900">Help</Link>
          <span className="w-1 h-1 rounded-full bg-slate-300"></span>
          <Link href="/privacy" className="hover:text-slate-900">Privacy</Link>
          <span className="w-1 h-1 rounded-full bg-slate-300"></span>
          <Link href="/terms" className="hover:text-slate-900">Terms</Link>
        </div>
      </div>
    </div>
  )
}
