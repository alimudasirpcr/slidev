<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import { useNarration } from '../composables/useNarration'

const { hasNarration, currentNarration, currentSlideNarrations } = useNarration()

const containerRef = ref<HTMLElement | null>(null)

// Auto-scroll to active entry when narration changes
watch(currentNarration, async () => {
  await nextTick()
  const active = containerRef.value?.querySelector('.narration-entry-active')
  active?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
})
</script>

<template>
  <div v-if="!hasNarration" class="narration-empty">
    <div class="narration-empty-icon">
      📝
    </div>
    <div>No narration data</div>
    <div class="narration-empty-hint">
      Add a <code>*-narration.json</code> file next to your slide deck.
    </div>
  </div>
  <div v-else ref="containerRef" class="narration-panel">
    <div
      v-for="entry in currentSlideNarrations"
      :key="entry.index"
      class="narration-entry"
      :class="{ 'narration-entry-active': entry.index === currentNarration?.index }"
    >
      <div class="narration-label">
        {{ entry.label }}
      </div>
      <div class="narration-text">
        {{ entry.narration_text }}
      </div>
    </div>
  </div>
</template>

<style scoped>
.narration-panel {
  height: 100%;
  overflow-y: auto;
  padding: 0.5rem 1rem;
}

.narration-entry {
  padding: 0.5rem 0.75rem;
  border-left: 3px solid transparent;
  border-radius: 0.375rem;
  margin-bottom: 0.5rem;
  transition: all 0.15s ease;
  opacity: 0.45;
}

.narration-entry-active {
  border-left-color: var(--slidev-slide-container-bg, #2aa7e1);
  background: rgba(42, 167, 225, 0.08);
  opacity: 1;
}

.narration-entry:not(.narration-entry-active):hover {
  opacity: 0.65;
}

.narration-label {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.75rem;
  color: var(--slidev-slide-container-bg, #2aa7e1);
  letter-spacing: 0.05em;
  text-transform: uppercase;
  margin-bottom: 0.25rem;
  opacity: 0.8;
}

.narration-entry-active .narration-label {
  opacity: 1;
}

.narration-text {
  font-size: 0.9rem;
  line-height: 1.55;
  color: inherit;
}

.narration-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: rgba(255, 255, 255, 0.35);
  text-align: center;
  padding: 2rem;
}

.narration-empty-icon {
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

.narration-empty-hint {
  font-size: 0.8rem;
  margin-top: 0.5rem;
  opacity: 0.6;
}

.narration-empty-hint code {
  background: rgba(255, 255, 255, 0.08);
  padding: 0.125rem 0.375rem;
  border-radius: 0.25rem;
  font-size: 0.75rem;
}
</style>
