'use client'

import { ChecklistItem } from '@/components/checklist-item'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import type { ChecklistSection as ChecklistSectionType } from '@/lib/checklist-data'
import { CheckCircle2 } from 'lucide-react'

interface ChecklistSectionProps {
  section: ChecklistSectionType
  checkedItems: Set<string>
  onItemChange: (itemId: string, checked: boolean) => void
  sectionIndex: number
}

const colorStyles = {
  emerald: {
    border: 'border-l-emerald-500',
    badge: 'bg-emerald-500/20 text-emerald-400',
    progress: 'bg-emerald-500',
    icon: 'text-emerald-500',
  },
  amber: {
    border: 'border-l-amber-500',
    badge: 'bg-amber-500/20 text-amber-400',
    progress: 'bg-amber-500',
    icon: 'text-amber-500',
  },
  rose: {
    border: 'border-l-rose-500',
    badge: 'bg-rose-500/20 text-rose-400',
    progress: 'bg-rose-500',
    icon: 'text-rose-500',
  },
  cyan: {
    border: 'border-l-cyan-500',
    badge: 'bg-cyan-500/20 text-cyan-400',
    progress: 'bg-cyan-500',
    icon: 'text-cyan-500',
  },
}

export function ChecklistSection({
  section,
  checkedItems,
  onItemChange,
  sectionIndex,
}: ChecklistSectionProps) {
  const completedCount = section.items.filter((item) => checkedItems.has(item.id)).length
  const totalCount = section.items.length
  const progressValue = (completedCount / totalCount) * 100
  const isComplete = completedCount === totalCount
  const styles = colorStyles[section.color]

  return (
    <Card
      className={cn(
        'border-l-4 transition-all duration-300',
        styles.border,
        isComplete && 'ring-2 ring-primary/30'
      )}
      style={{ animationDelay: `${sectionIndex * 100}ms` }}
    >
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-3">
            <span
              className={cn(
                'flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold',
                styles.badge
              )}
            >
              {sectionIndex + 1}
            </span>
            <div>
              <CardTitle className="text-base sm:text-lg flex items-center gap-2 text-balance">
                {section.title}
                {isComplete && <CheckCircle2 className={cn('w-5 h-5', styles.icon)} />}
              </CardTitle>
              {section.subtitle && (
                <CardDescription className="mt-1 text-xs sm:text-sm">
                  {section.subtitle}
                </CardDescription>
              )}
            </div>
          </div>
          <span className={cn('text-sm font-medium px-2.5 py-1 rounded-full', styles.badge)}>
            {completedCount}/{totalCount}
          </span>
        </div>
        <div className="mt-3">
          <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-secondary">
            <div
              className={cn(
                'h-full transition-all duration-500 ease-out rounded-full',
                section.color === 'emerald' && 'bg-emerald-500',
                section.color === 'amber' && 'bg-amber-500',
                section.color === 'rose' && 'bg-rose-500',
                section.color === 'cyan' && 'bg-cyan-500'
              )}
              style={{ width: `${progressValue}%` }}
            />
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-1">
          {section.items.map((item) => (
            <ChecklistItem
              key={item.id}
              item={item}
              checked={checkedItems.has(item.id)}
              onCheckedChange={(checked) => onItemChange(item.id, checked)}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
