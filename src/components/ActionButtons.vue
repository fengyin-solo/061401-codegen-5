<script setup lang="ts">
import { computed } from 'vue'
import type { ActionType, ActionEffect, RegionConfig } from '@/types/game'

interface ActionButton {
  label: string
  icon: string
  description: string
  action: () => void
  disabled: boolean
  bgClass: string
  hoverClass: string
  actionType: ActionType
}

interface Props {
  canGatherWood: boolean
  canGatherStone: boolean
  canHunt: boolean
  canDrink: boolean
  disabled: boolean
  currentRegion: RegionConfig
  getActionEffects: (action: ActionType) => ActionEffect
}

const props = defineProps<Props>()

const emit = defineEmits<{
  gatherWood: []
  gatherStone: []
  hunt: []
  drink: []
}>()

function formatEffectValue(value: number | undefined): string {
  if (value === undefined || value === 0) return ''
  const sign = value > 0 ? '+' : ''
  return `${sign}${value}`
}

function isEffectPositive(value: number | undefined, isReverse?: boolean): boolean | null {
  if (value === undefined || value === 0) return null
  if (isReverse) return value < 0
  return value > 0
}

function getEffectColorClass(value: number | undefined, isReverse?: boolean): string {
  const positive = isEffectPositive(value, isReverse)
  if (positive === null) return 'text-gray-400'
  return positive ? 'text-green-400' : 'text-red-400'
}

const buttons = computed<ActionButton[]>(() => [
  {
    label: '采集木头',
    icon: '🪵',
    description: '获得木材，消耗体力',
    action: () => emit('gatherWood'),
    disabled: false,
    bgClass: 'bg-amber-900/40',
    hoverClass: 'hover:bg-amber-800/60',
    actionType: 'gatherWood',
  },
  {
    label: '采集石头',
    icon: '🪨',
    description: '获得石头，消耗体力',
    action: () => emit('gatherStone'),
    disabled: false,
    bgClass: 'bg-gray-700/40',
    hoverClass: 'hover:bg-gray-600/60',
    actionType: 'gatherStone',
  },
  {
    label: '打猎',
    icon: '🏹',
    description: '回复生命，降低饥饿',
    action: () => emit('hunt'),
    disabled: false,
    bgClass: 'bg-red-900/40',
    hoverClass: 'hover:bg-red-800/60',
    actionType: 'hunt',
  },
  {
    label: '喝水',
    icon: '💧',
    description: '减少口渴，消耗木材',
    action: () => emit('drink'),
    disabled: false,
    bgClass: 'bg-blue-900/40',
    hoverClass: 'hover:bg-blue-800/60',
    actionType: 'drink',
  },
])

function getButtonDisabled(btn: ActionButton, index: number): boolean {
  if (props.disabled) return true
  if (index === 0) return !props.canGatherWood
  if (index === 1) return !props.canGatherStone
  if (index === 2) return !props.canHunt
  return !props.canDrink
}

function getRegionModifierText(actionType: ActionType): string {
  const modifier = props.currentRegion.actionModifiers[actionType]
  const parts: string[] = []
  if (modifier.health) {
    const sign = modifier.health > 0 ? '+' : ''
    parts.push(`❤️${sign}${modifier.health}`)
  }
  if (modifier.hunger) {
    const sign = modifier.hunger > 0 ? '+' : ''
    parts.push(`🍖${sign}${modifier.hunger}`)
  }
  if (modifier.thirst) {
    const sign = modifier.thirst > 0 ? '+' : ''
    parts.push(`💧${sign}${modifier.thirst}`)
  }
  if (modifier.wood) {
    const sign = modifier.wood > 0 ? '+' : ''
    parts.push(`🪵${sign}${modifier.wood}`)
  }
  if (modifier.stone) {
    const sign = modifier.stone > 0 ? '+' : ''
    parts.push(`🪨${sign}${modifier.stone}`)
  }
  return parts.join(' ')
}
</script>

<template>
  <div class="bg-game-card rounded-2xl p-6 border border-game-border shadow-xl">
    <div class="flex items-center justify-between mb-5">
      <h2 class="text-xl font-bold text-white flex items-center gap-2">
        <span>⚡</span>
        <span>行动</span>
      </h2>
      <div class="flex items-center gap-2 text-sm">
        <span>{{ currentRegion.icon }}</span>
        <span class="text-gray-400">{{ currentRegion.name }}</span>
      </div>
    </div>

    <div class="grid grid-cols-2 gap-3">
      <div
        v-for="(btn, index) in buttons"
        :key="btn.label"
        class="relative group"
      >
        <button
          @click="btn.action"
          :disabled="getButtonDisabled(btn, index)"
          :class="[
            btn.bgClass,
            'w-full relative p-4 rounded-xl border border-game-border transition-all duration-200',
            'flex flex-col items-center justify-center gap-2 text-center',
            getButtonDisabled(btn, index)
              ? 'opacity-40 cursor-not-allowed'
              : [btn.hoverClass, 'hover:scale-[1.02] hover:shadow-lg cursor-pointer active:scale-[0.98]'],
          ]"
        >
          <span class="text-3xl">{{ btn.icon }}</span>
          <span class="text-white font-semibold text-sm">{{ btn.label }}</span>
          <span class="text-gray-400 text-xs">{{ btn.description }}</span>

          <div class="mt-1 pt-1 border-t border-white/10 w-full">
            <div v-if="getRegionModifierText(btn.actionType)" class="text-[10px] text-yellow-400/80">
              区域: {{ getRegionModifierText(btn.actionType) }}
            </div>
            <div v-else class="text-[10px] text-gray-500">
              区域: 无加成
            </div>
          </div>
        </button>
      </div>
    </div>
  </div>
</template>
