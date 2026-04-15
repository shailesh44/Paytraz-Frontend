"use client"

import { useState } from "react"
import { Copy, KeyRound, RefreshCw, Eye, EyeOff, Check, Plus, Trash2 } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { Badge } from "@/components/ui/Badge"

export default function ApiSettingsPage() {
  const [showSecret, setShowSecret] = useState(false)
  const [copied, setCopied] = useState(false)
  
  const publishableKey = "pk_test_51NxYz8L9qXz...aK8v2xP"
  const secretKey = "sk_test_89Hb...4jNq9"

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-8 max-w-5xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">API Keys & Webhooks</h1>
        <p className="text-sm text-slate-500 mt-1">Manage your integration credentials and configure webhook endpoints to receive events.</p>
      </div>

      {/* Environment Toggle */}
      <div className="flex items-center border border-slate-200 rounded-lg p-1 w-max bg-slate-50">
        <button className="px-4 py-1.5 text-sm font-medium rounded-md bg-white text-slate-900 shadow-sm border border-slate-200 cursor-default">
          Test Mode
        </button>
        <button className="px-4 py-1.5 text-sm font-medium rounded-md text-slate-500 hover:text-slate-900 cursor-not-allowed opacity-50">
          Live Mode (Requires Activation)
        </button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Standard Access Keys</CardTitle>
              <CardDescription>Use these keys to authenticate API requests from your backend.</CardDescription>
            </div>
            <Badge variant="warning">Test Environment</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Publishable Key</label>
            <div className="flex mt-1">
              <Input 
                value={publishableKey} 
                readOnly 
                className="font-mono text-xs rounded-r-none bg-slate-50 focus-visible:ring-0 cursor-text" 
              />
              <Button 
                variant="outline" 
                className="rounded-l-none border-l-0 px-3"
                onClick={() => handleCopy(publishableKey)}
              >
                {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4 text-slate-500" />}
              </Button>
            </div>
            <p className="text-xs text-slate-500">Only use this key in your client-side code (e.g., Paytraz.js loaded in a browser).</p>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Secret Key</label>
            <div className="flex mt-1">
              <Input 
                type={showSecret ? "text" : "password"}
                value={secretKey} 
                readOnly 
                className="font-mono text-xs rounded-none bg-slate-50 focus-visible:ring-0 cursor-text border-r-0" 
              />
              <Button 
                variant="outline" 
                className="rounded-none border-x-0 px-3 text-slate-500"
                onClick={() => setShowSecret(!showSecret)}
              >
                {showSecret ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
              <Button 
                variant="outline" 
                className="rounded-l-none px-3"
                onClick={() => handleCopy(secretKey)}
              >
                {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4 text-slate-500" />}
              </Button>
            </div>
            <p className="text-[11px] text-amber-600 font-medium">Never share your secret key. Keep it guarded and only use it on your backend servers.</p>
          </div>

          <div className="pt-4 flex items-center justify-end border-t">
            <Button variant="secondary" size="sm">
              <RefreshCw className="mr-2 h-4 w-4" />
              Roll Keys
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Webhook Endpoints</CardTitle>
              <CardDescription>Receive real-time HTTP POST alerts when events happen on your account.</CardDescription>
            </div>
            <Button size="sm">
              <Plus className="mr-2 h-4 w-4" />
              Add Endpoint
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border border-slate-200 overflow-hidden text-sm">
            <div className="grid grid-cols-12 bg-slate-50 p-3 font-medium text-slate-500 border-b">
              <div className="col-span-5">URL</div>
              <div className="col-span-4">Events</div>
              <div className="col-span-2">Status</div>
              <div className="col-span-1 text-right"></div>
            </div>
            <div className="grid grid-cols-12 p-3 items-center border-b last:border-0 hover:bg-slate-50 transition-colors">
              <div className="col-span-5 truncate text-slate-900 font-mono text-xs">https://api.acmecorp.com/webhooks/paytraz</div>
              <div className="col-span-4 text-slate-500 text-xs">
                <Badge variant="outline" className="font-normal text-[10px] mr-1">payment.success</Badge>
                <Badge variant="outline" className="font-normal text-[10px]">escrow.released</Badge>
              </div>
              <div className="col-span-2">
                <Badge variant="success">Enabled</Badge>
              </div>
              <div className="col-span-1 text-right">
                <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-red-600">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

    </div>
  )
}
