import { useState } from 'react'
import { format, parse } from 'date-fns'
import { CalendarIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'

function formatOrdinal(day: number): string {
  const s = ['th', 'st', 'nd', 'rd']
  const v = day % 100
  return day + (s[(v - 20) % 10] || s[v] || s[0])
}

function toDisplayString(date: Date): string {
  return `${formatOrdinal(date.getDate())} ${format(date, 'MMMM yyyy')}`
}

function parseDisplayString(value: string): Date | undefined {
  if (!value) return undefined
  // Parse "15th March 1996" format
  const cleaned = value.replace(/(st|nd|rd|th)/, '')
  try {
    const date = parse(cleaned, 'd MMMM yyyy', new Date())
    return isNaN(date.getTime()) ? undefined : date
  } catch {
    return undefined
  }
}

interface DatePickerProps {
  value: string
  onChange: (value: string) => void
}

export function DatePicker({ value, onChange }: DatePickerProps) {
  const [open, setOpen] = useState(false)
  const selected = parseDisplayString(value)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            'w-full justify-start text-left font-normal h-9',
            !value && 'text-muted-foreground'
          )}
        >
          <CalendarIcon className="mr-2 h-4 w-4" />
          {value || 'Pick a date'}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0 overflow-auto max-h-[var(--radix-popover-content-available-height,400px)]" align="start">
        <Calendar
          className="w-full [&_.rdp-month]:w-full [&_.rdp-weeks]:w-full [&_.rdp-week]:justify-around [&_.rdp-weekdays]:justify-around"
          mode="single"
          selected={selected}
          onSelect={(date) => {
            if (date) {
              onChange(toDisplayString(date))
            }
            setOpen(false)
          }}
          captionLayout="dropdown"
          startMonth={new Date(1950, 0)}
          endMonth={new Date(2010, 11)}
          defaultMonth={selected ?? new Date(1996, 0)}
        />
      </PopoverContent>
    </Popover>
  )
}
