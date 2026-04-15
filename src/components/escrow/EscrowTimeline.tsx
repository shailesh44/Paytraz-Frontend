"use client"

import { Check, Clock, Truck, ShieldCheck } from "lucide-react"

export type TimelineStepStatus = "completed" | "current" | "upcoming"

interface TimelineStep {
  id: string
  title: string
  description: string
  date?: string
  status: TimelineStepStatus
  icon: any
}

interface EscrowTimelineProps {
  steps: TimelineStep[]
}

export function EscrowTimeline({ steps }: EscrowTimelineProps) {
  return (
    <nav aria-label="Progress">
      <ol role="list" className="overflow-hidden">
        {steps.map((step, stepIdx) => (
          <li key={step.id} className={`relative ${stepIdx !== steps.length - 1 ? 'pb-10' : ''}`}>
            {stepIdx !== steps.length - 1 ? (
              <div
                className={`absolute left-4 top-4 -ml-px mt-0.5 h-full w-0.5 ${
                  step.status === 'completed' ? 'bg-blue-600' : 'bg-slate-200'
                }`}
                aria-hidden="true"
              />
            ) : null}
            
            <div className="relative flex items-start group">
              <span className="flex h-9 items-center">
                <span className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full ${
                  step.status === 'completed' ? 'bg-blue-600' :
                  step.status === 'current' ? 'border-2 border-blue-600 bg-white' :
                  'border-2 border-slate-300 bg-white'
                }`}>
                  <step.icon className={`h-4 w-4 ${
                    step.status === 'completed' ? 'text-white' :
                    step.status === 'current' ? 'text-blue-600' :
                    'text-slate-400'
                  }`} />
                </span>
              </span>
              
              <span className="ml-4 min-w-0 flex flex-col">
                <span className={`text-sm font-medium tracking-tight ${
                  step.status === 'completed' ? 'text-slate-900 list-none' :
                  step.status === 'current' ? 'text-blue-600' :
                  'text-slate-500'
                }`}>
                  {step.title}
                </span>
                <span className="text-sm text-slate-500">{step.description}</span>
                {step.date && <span className="text-xs text-slate-400 mt-1">{step.date}</span>}
              </span>
            </div>
          </li>
        ))}
      </ol>
    </nav>
  )
}
