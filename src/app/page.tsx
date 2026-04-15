import Image from "next/image"
import Link from "next/link"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/Button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/Accordion"
import { ArrowRight, ShieldCheck, Zap, Globe, Lock, Smartphone } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-white px-6 pb-24 pt-32 sm:px-12 sm:pb-32 lg:px-24">
          <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
            <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-blue-100 to-blue-400 opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" style={{clipPath:"polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)"}}></div>
          </div>
          
          <div className="mx-auto max-w-5xl text-center">
            <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 sm:text-7xl">
              Your Digital Wallet, <br/>
              <span className="text-blue-600">Made Simple.</span>
            </h1>
            <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-slate-600">
              Paytraz provides a unified platform for personal transactions, merchant payments, and secure escrow services. Built for the modern ecosystem.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button size="lg" asChild className="group">
                <Link href="/signup">
                  Get Started <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/login">Go to Dashboard</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Feature Cards Section */}
        <section id="features" className="py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-base font-semibold leading-7 text-blue-600">Why Paytraz?</h2>
              <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Everything you need to manage your money
              </p>
            </div>
            
            <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
              <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                <div className="flex flex-col bg-white rounded-2xl p-8 shadow-sm border border-slate-100 transition-shadow hover:shadow-md">
                  <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-slate-900">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
                      <Zap className="h-5 w-5 text-blue-600" aria-hidden="true" />
                    </div>
                    Fast Transactions
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                    <p className="flex-auto">Experience lightning-fast P2P transfers and vendor payouts across the globe.</p>
                  </dd>
                </div>
                
                <div className="flex flex-col bg-white rounded-2xl p-8 shadow-sm border border-slate-100 transition-shadow hover:shadow-md">
                  <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-slate-900">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
                      <ShieldCheck className="h-5 w-5 text-blue-600" aria-hidden="true" />
                    </div>
                    Secure Escrow
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                    <p className="flex-auto">Protect high-value transactions with our built-in, dispute-ready escrow system.</p>
                  </dd>
                </div>
                
                <div className="flex flex-col bg-white rounded-2xl p-8 shadow-sm border border-slate-100 transition-shadow hover:shadow-md">
                  <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-slate-900">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
                      <Lock className="h-5 w-5 text-blue-600" aria-hidden="true" />
                    </div>
                    Enterprise Security
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                    <p className="flex-auto">Bank-grade encryption, 2FA, and constant monitoring keep your funds safe.</p>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* Ecosystem Section */}
        <section id="ecosystem" className="bg-slate-900 py-24 sm:py-32 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
          <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              The Paytraz Ecosystem
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">
              Seamlessly connect with our partner applications for a unified digital experience.
            </p>
            
            <div className="mx-auto mt-16 grid max-w-lg grid-cols-1 items-center gap-x-8 gap-y-10 sm:max-w-xl sm:grid-cols-3 sm:gap-x-10 lg:mx-0 lg:max-w-none lg:grid-cols-3">
              <div className="col-span-1 flex flex-col items-center justify-center p-8 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors cursor-pointer backdrop-blur-sm">
                <Smartphone className="h-12 w-12 text-blue-400 mb-4" />
                <h3 className="text-xl font-bold text-white">Chatezy</h3>
                <p className="text-sm text-slate-400 mt-2">P2P messaging & payments</p>
              </div>
              <div className="col-span-1 flex flex-col items-center justify-center p-8 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors cursor-pointer backdrop-blur-sm">
                <Globe className="h-12 w-12 text-teal-400 mb-4" />
                <h3 className="text-xl font-bold text-white">Tradado</h3>
                <p className="text-sm text-slate-400 mt-2">Global marketplace</p>
              </div>
              <div className="col-span-1 flex flex-col items-center justify-center p-8 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors cursor-pointer backdrop-blur-sm">
                <ArrowRight className="h-12 w-12 text-purple-400 mb-4" />
                <h3 className="text-xl font-bold text-white">Tradezy</h3>
                <p className="text-sm text-slate-400 mt-2">Crypto exchange</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 sm:py-32">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl text-center mb-16">
              Frequently asked questions
            </h2>
            
            <Accordion type="single" collapsible className="w-full bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <AccordionItem value="item-1">
                <AccordionTrigger>What is the Paytraz escrow system?</AccordionTrigger>
                <AccordionContent>
                  The escrow system securely holds funds for a transaction until both the buyer and seller are satisfied according to agreed-upon terms, protecting both parties from fraud.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>How long do vendor payouts take?</AccordionTrigger>
                <AccordionContent>
                  Vendor payouts to local banks are typically processed within 1-2 business days. Cryptocurrency stablecoin conversions are nearly instant.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>Are there any hidden fees?</AccordionTrigger>
                <AccordionContent>
                  No. We believe in transparent pricing. P2P transfers are free. Vendor transactions carry a standard 2.9% + $0.30 fee, which is always displayed before confirming payment.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4">
                <AccordionTrigger>Can I integrate Paytraz into my own website?</AccordionTrigger>
                <AccordionContent>
                  Yes! Our Developer Dashboard provides API keys and webhooks, allowing you to easily generate checkout sessions and accept payments on your platform.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  )
}
