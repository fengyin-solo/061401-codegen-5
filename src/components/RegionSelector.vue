<script setup lang="ts">
import { computed } from 'vue'
import type { RegionType, RegionConfig, ActionEffect } from '@/types/game'
import { regionConfigs } from '@/data/events'

interface Props {
  currentRegion: RegionType
  disabled: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
  travel: [region: RegionType]
}>()

const regions = computed<RegionConfig[]>(() => Object.values(regionConfigs))

function formatEffect(value: number | undefined, positivePrefix = ''): string {
  if (value === undefined || value === 0) return ''
  const sign = value > 0 ? '+' : ''
  return `${sign}${value}`
}

function getTravelCostText(cost: ActionEffect): string {
  const parts: string[] = []
  if (cost.health && cost.health < 0) parts.push(`❤️${cost.health}`)
  if (cost.hunger && cost.hunger > 0) parts.push(`🍖+${cost.hunger}`)
  if (cost.thirst && cost.thirst > 0) parts.push(`💧+${cost.thirst}`)
  return parts.join('  ')
}

function getModifierText(modifier: ActionEffect): string {
  const parts: string[] = []
  if (modifier.health) parts.push(`❤️${formatEffect(modifier.health)}`)
  if (modifier.hunger) parts.push(`🍖${formatEffect(modifier.hunger)}`)
  if (modifier.thirst) parts.push(`💧${formatEffect(modifier.thirst)}`)
  if (modifier.wood) parts.push(`🪵${formatEffect(modifier.wood)}`)
  if (modifier.stone) parts.push(`🪨${formatEffect(modifier.stone)}`)
  return parts.join(' ')
}

function getAccentBorderClass(config: RegionConfig, isActive: boolean): string {
  if (isActive) {
    switch (config.accentColor) {
      case 'green':
        return 'border-green-400 ring-2 ring-green-400/40'
      case 'blue':
        return 'border-blue-400 ring-2 ring-blue-400/40'
      case 'slate':
        return 'border-slate-300 ring-2 ring-slate-400/40'
      default:
        return 'border-game-border'
    }
  }
  return 'border-game-border hover:border-gray-500'
}

function getActiveBadgeClass(config: RegionConfig): string {
  switch (config.accentColor) {
    case 'green':
      return 'bg-green-500/20 text-green-300 border-green-500/40'
    case 'blue':
      return 'bg-blue-500/20 text-blue-300 border-blue-500/40'
    case 'slate':
      return 'bg-slate-500/20 text-slate-200 border-slate-400/40'
    default:
      return 'bg-gray-500/20 text-gray-300 border-gray-400/40'
  }
}
</script>

<template>
  <div class="bg-game-card rounded-2xl p-6 border border-game-border shadow-xl">
    <h2 class="text-xl font-bold text-white mb-5 flex items-center gap-2">
      <span>🗺️</span>
      <span>区域探索</span>
    </h2>

    <div class="space-y-3">
      <div
        v-for="config in regions"
        :key="config.id"
        class="relative rounded-xl border transition-all duration-200 overflow-hidden"
        :class="[
          getAccentBorderClass(config, currentRegion === config.id),
          disabled ? 'opacity-60' : '',
        ]"
      >
        <div
          class="absolute inset-0 bg-gradient-to-br opacity-60 pointer-events-none"
          :class="config.bgGradient"
        ></div>

        <div class="relative p-4">
          <div class="flex items-start justify-between gap-3 mb-2">
            <div class="flex items-center gap-3">
              <span class="text-3xl">{{ config.icon }}</span>
              <div>
                <div class="flex items-center gap-2">
                  <h3 class="text-white font-bold text-base">{{ config.name }}</h3>
                  <span
                    v-if="currentRegion === config.id"
                    class="text-xs px-2 py-0.5 rounded-full border"
                    :class="getActiveBadgeClass(config)"
                  >
                    当前位置
                  </span>
                </div>
                <p class="text-gray-400 text-xs mt-0.5 max-w-[220px]">{{ config.description }}</p>
              </div>
            </div>
          </div>

          <div class="mt-3 pt-3 border-t border-white/10">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <div class="flex-1 min-w-0">
                <div class="text-xs text-gray-400 mb-1">行动加成</div>
                <div class="text-xs space-x-3">
                  <span class="text-amber-400">
                    🪵 {{ getModifierText(config.actionModifiers.gatherWood) || '无' }}
                  </span>
                  <span class="text-gray-300">
                    🪨 {{ getModifierText(config.actionModifiers.gatherStone) || '无' }}
                  </span>
                </div>
                <div class="text-xs space-x-3 mt-1">
                  <span class="text-red-400">
                    🏹 {{ getModifierText(config.actionModifiers.hunt) || '无' }}
                  </span>
                  <span class="text-blue-400">
                    💧 {{ getModifierText(config.actionModifiers.drink) || '无' }}
                  </span>
                </div>
              </div>

              <button
                v-if="currentRegion !== config.id"
                @click="emit('travel', config.id)"
                :disabled="disabled"
                class="shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                :class="[
                  disabled
                    ? 'bg-gray-700/50 text-gray-500 cursor-not-allowed'
                    : 'bg-white/10 hover:bg-white/20 text-white hover:scale-[1.02] active:scale-[0.98]',
                ]"
              >
                <div>🚶 前往</div>
                <div class="text-[10px] text-gray-400 mt-0.5">
                  {{ getTravelCostText(config.travelCost) }}
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
