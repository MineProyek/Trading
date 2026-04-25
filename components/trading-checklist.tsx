'use client'

import { useState, useEffect, useCallback } from 'react'
import { useTheme } from 'next-themes'
import { ChecklistSection } from '@/components/checklist-section'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { tradingModels } from '@/lib/checklist-data'
import { RotateCcw, TrendingUp, CheckCircle2, Target, Moon, Sun, Monitor } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const STORAGE_KEY = 'trading-checklist-state'
const MODEL_STORAGE_KEY = 'trading-checklist-model'

export function TradingChecklist() {
  const [checkedItems, setCheckedItems] = useState<Record<string, Set<string>>>({})
  const [activeModelId, setActiveModelId] = useState(tradingModels[0].id)
  const [isLoaded, setIsLoaded] = useState(false)
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  const activeModel = tradingModels.find((m) => m.id === activeModelId) || tradingModels[0]

  // Mount check for theme
  useEffect(() => {
    setMounted(true)
  }, [])

  // Load from localStorage on mount
  useEffect(() => {
    const storedChecklist = localStorage.getItem(STORAGE_KEY)
    const storedModel = localStorage.getItem(MODEL_STORAGE_KEY)

    if (storedChecklist) {
      try {
        const parsed = JSON.parse(storedChecklist)
        const converted: Record<string, Set<string>> = {}
        for (const key in parsed) {
          converted[key] = new Set(parsed[key])
        }
        setCheckedItems(converted)
      } catch {
        // Invalid data, start fresh
      }
    }

    if (storedModel && tradingModels.find((m) => m.id === storedModel)) {
      setActiveModelId(storedModel)
    }

    setIsLoaded(true)
  }, [])

  // Save to localStorage when checkedItems changes
  useEffect(() => {
    if (isLoaded) {
      const toStore: Record<string, string[]> = {}
      for (const key in checkedItems) {
        toStore[key] = [...checkedItems[key]]
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toStore))
    }
  }, [checkedItems, isLoaded])

  // Save model selection
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(MODEL_STORAGE_KEY, activeModelId)
    }
  }, [activeModelId, isLoaded])

  const handleItemChange = useCallback(
    (itemId: string, checked: boolean) => {
      setCheckedItems((prev) => {
        const modelItems = new Set(prev[activeModelId] || [])
        if (checked) {
          modelItems.add(itemId)
        } else {
          modelItems.delete(itemId)
        }
        return { ...prev, [activeModelId]: modelItems }
      })
    },
    [activeModelId]
  )

  const handleReset = useCallback(() => {
    setCheckedItems((prev) => ({ ...prev, [activeModelId]: new Set() }))
  }, [activeModelId])

  const currentCheckedItems = checkedItems[activeModelId] || new Set()
  const totalItems = activeModel.sections.reduce((acc, section) => acc + section.items.length, 0)
  const completedItems = currentCheckedItems.size
  const overallProgress = totalItems > 0 ? (completedItems / totalItems) * 100 : 0
  const isAllComplete = completedItems === totalItems && totalItems > 0

  if (!isLoaded || !mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse flex items-center gap-3">
          <TrendingUp className="w-6 h-6 text-primary animate-bounce" />
          <span className="text-muted-foreground">Loading...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pb-8 bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/20">
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-bold text-foreground text-balance">
                  {activeModel.name}
                </h1>
                <p className="text-xs sm:text-sm text-muted-foreground">ICT Trading Checklist</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {/* Theme Toggle */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="icon" className="h-9 w-9">
                    {resolvedTheme === 'dark' ? (
                      <Moon className="h-4 w-4" />
                    ) : (
                      <Sun className="h-4 w-4" />
                    )}
                    <span className="sr-only">Toggle theme</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => setTheme('light')}>
                    <Sun className="mr-2 h-4 w-4" />
                    Light
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setTheme('dark')}>
                    <Moon className="mr-2 h-4 w-4" />
                    Dark
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setTheme('system')}>
                    <Monitor className="mr-2 h-4 w-4" />
                    System
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Button
                variant="outline"
                size="sm"
                onClick={handleReset}
                className="gap-2"
                disabled={completedItems === 0}
              >
                <RotateCcw className="w-4 h-4" />
                <span className="hidden sm:inline">Reset</span>
              </Button>
            </div>
          </div>

          {/* Model Tabs */}
          <div className="mt-4 flex gap-2">
            {tradingModels.map((model) => (
              <button
                key={model.id}
                onClick={() => setActiveModelId(model.id)}
                className={cn(
                  'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                  'border focus:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  activeModelId === model.id
                    ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                    : 'bg-secondary/50 text-muted-foreground border-border hover:bg-secondary hover:text-foreground'
                )}
              >
                {model.shortName}
              </button>
            ))}
          </div>

          {/* Model Description */}
          <p className="mt-2 text-xs text-muted-foreground">{activeModel.description}</p>

          {/* Overall Progress */}
          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground flex items-center gap-2">
                <Target className="w-4 h-4" />
                Progress Trading Plan
              </span>
              <span
                className={cn(
                  'font-semibold transition-colors',
                  isAllComplete ? 'text-primary' : 'text-foreground'
                )}
              >
                {completedItems}/{totalItems}
              </span>
            </div>
            <Progress value={overallProgress} className="h-2" />
          </div>
        </div>
      </header>

      {/* Success Banner */}
      {isAllComplete && (
        <div className="max-w-3xl mx-auto px-4 mt-4">
          <div className="flex items-center gap-3 p-4 rounded-xl bg-primary/20 border border-primary/30 animate-in fade-in slide-in-from-top-2 duration-300">
            <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
            <div>
              <p className="font-semibold text-primary">Trading Plan Complete!</p>
              <p className="text-sm text-primary/80">
                Semua checklist sudah divalidasi. Eksekusi trade dengan disiplin!
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Checklist Sections */}
      <main className="max-w-3xl mx-auto px-4 mt-6 space-y-4">
        {activeModel.sections.map((section, index) => (
          <ChecklistSection
            key={section.id}
            section={section}
            checkedItems={currentCheckedItems}
            onItemChange={handleItemChange}
            sectionIndex={index}
          />
        ))}
      </main>

      {/* Footer */}
      <footer className="max-w-3xl mx-auto px-4 mt-8 pt-6 border-t border-border">
        <p className="text-center text-xs sm:text-sm text-muted-foreground text-pretty">
          Ikuti checklist dengan disiplin untuk meningkatkan win rate trading Anda
        </p>
      </footer>
    </div>
  )
}
