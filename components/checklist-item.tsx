'use client'

import { Checkbox } from '@/components/ui/checkbox'
import { cn } from '@/lib/utils'
import type { ChecklistItem as ChecklistItemType } from '@/lib/checklist-data'

interface ChecklistItemProps {
  item: ChecklistItemType
  checked: boolean
  onCheckedChange: (checked: boolean) => void
}

export function ChecklistItem({ item, checked, onCheckedChange }: ChecklistItemProps) {
  return (
    <label
      htmlFor={item.id}
      className={cn(
        'flex items-start gap-3 p-3 rounded-lg cursor-pointer transition-all duration-200',
        'hover:bg-secondary/50 active:scale-[0.99]',
        checked && 'bg-primary/10'
      )}
    >
      <Checkbox
        id={item.id}
        checked={checked}
        onCheckedChange={onCheckedChange}
        className={cn(
          'mt-0.5 border-2 transition-all duration-200',
          checked
            ? 'border-primary bg-primary text-primary-foreground'
            : 'border-muted-foreground/40'
        )}
      />
      <div className="flex-1 min-w-0">
        <p
          className={cn(
            'text-sm sm:text-base font-medium leading-relaxed transition-all duration-200',
            checked ? 'text-primary line-through opacity-70' : 'text-foreground'
          )}
        >
          {item.text}
        </p>
        {item.hint && (
          <p
            className={cn(
              'text-xs sm:text-sm mt-1 leading-relaxed transition-opacity duration-200',
              checked ? 'text-muted-foreground/50' : 'text-muted-foreground'
            )}
          >
            {item.hint}
          </p>
        )}
      </div>
    </label>
  )
}
