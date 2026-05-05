type ClassValue =
  | string
  | number
  | null
  | undefined
  | false
  | Record<string, boolean>
  | ClassValue[]

/** Tiny `clsx`-style class joiner. Skips falsy values, expands records and arrays. */
export function cn(...inputs: ClassValue[]): string {
  const out: string[] = []
  for (const value of inputs) {
    if (!value) continue
    if (typeof value === 'string' || typeof value === 'number') {
      out.push(String(value))
    } else if (Array.isArray(value)) {
      const inner = cn(...value)
      if (inner) out.push(inner)
    } else if (typeof value === 'object') {
      for (const [key, on] of Object.entries(value)) {
        if (on) out.push(key)
      }
    }
  }
  return out.join(' ')
}
