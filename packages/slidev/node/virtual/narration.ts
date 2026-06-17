import type { VirtualModuleTemplate } from './types'
import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { dirname, join, parse } from 'node:path'

export const templateNarration: VirtualModuleTemplate = {
  id: '/@slidev/narration',
  async getContent({ entry }) {
    // Derive narration file path: same dir, same base name + "-narration.json"
    const dir = dirname(entry)
    const base = parse(entry).name
    const narrationFile = join(dir, `${base}-narration.json`)

    let narrationData = null
    try {
      if (existsSync(narrationFile)) {
        const content = await readFile(narrationFile, 'utf-8')
        narrationData = JSON.parse(content)
      }
    }
    catch (e) {
      console.warn(`[slidev] Failed to load narration file: ${narrationFile}`, e)
    }

    return [
      `import { shallowRef } from 'vue'`,
      `const rawData = ${JSON.stringify(narrationData)}`,
      `if (import.meta.hot) {`,
      `  import.meta.hot.data.narration ??= shallowRef(rawData)`,
      `  import.meta.hot.data.narration.value = rawData`,
      `  import.meta.hot.accept()`,
      `}`,
      `export const narrationData = import.meta.hot ? import.meta.hot.data.narration : shallowRef(rawData)`,
    ].join('\n')
  },
}
