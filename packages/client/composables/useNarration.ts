import { computed } from 'vue'
import { narrationData } from '#slidev/narration'
import { useNav } from './useNav'

export interface NarrationEntry {
  index: number
  label: string
  narration_text: string
}

export interface NarrationData {
  title?: string
  subtitle?: string
  slides: NarrationEntry[]
}

export function useNarration() {
  const { currentSlideNo, clicksContext } = useNav()

  // narrationData is a shallowRef from the virtual module
  const data = computed(() => narrationData.value as NarrationData | null)

  const hasNarration = computed(() => {
    const d = data.value
    return d !== null && d !== undefined && d.slides.length > 0
  })

  /**
   * Get all narration entries for the current slide.
   * Labels start with "S{slideNum}" followed by a space or dash.
   */
  const currentSlideNarrations = computed(() => {
    const d = data.value
    if (!d)
      return []
    const prefix = `S${currentSlideNo.value} `
    return d.slides.filter(e => e.label.startsWith(prefix))
  })

  /**
   * Get the narration entry for the current v-click frame.
   * "base" maps to clicksStart (usually 0), "vN" maps to clicksStart + N.
   */
  const currentNarration = computed((): NarrationEntry | null => {
    const entries = currentSlideNarrations.value
    if (entries.length === 0)
      return null

    const ctx = clicksContext.value
    if (!ctx)
      return entries[0]

    const current = ctx.current
    const start = ctx.clicksStart ?? 0
    const offset = current - start

    // offset 0 = "base", offset 1 = "v1", offset 2 = "v2", etc.
    if (offset < 0)
      return entries[0]
    if (offset >= entries.length)
      return entries[entries.length - 1]
    return entries[offset] ?? entries[entries.length - 1]
  })

  return {
    hasNarration,
    currentNarration,
    currentSlideNarrations,
  }
}
