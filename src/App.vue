<script setup lang="ts">
import { computed } from 'vue'
import StatusPanel from '@/components/StatusPanel.vue'
import ActionButtons from '@/components/ActionButtons.vue'
import EventLog from '@/components/EventLog.vue'
import GameOverModal from '@/components/GameOverModal.vue'
import RegionSelector from '@/components/RegionSelector.vue'
import { useGame } from '@/composables/useGame'
import type { RegionType } from '@/types/game'

const {
  state,
  highScore,
  currentRegionConfig,
  canPerformAction,
  getActionEffects,
  gatherWood,
  gatherStone,
  hunt,
  drink,
  travelTo,
  restart,
} = useGame()

const isNewRecord = computed(() => state.value.turn >= highScore.value && state.value.turn > 0)

const bgGradient = computed(() => currentRegionConfig.value.bgGradient)

function handleTravel(region: RegionType) {
  travelTo(region)
}
</script>

<template>
  <div class="min-h-screen bg-game-bg text-white transition-all duration-500">
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div :class="['absolute inset-0 bg-gradient-to-br transition-all duration-700', bgGradient]"></div>
      <div class="absolute top-0 left-1/4 w-96 h-96 bg-green-900/10 rounded-full blur-3xl"></div>
      <div class="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-900/10 rounded-full blur-3xl"></div>
    </div>

    <div class="relative z-10 max-w-7xl mx-auto px-4 py-8">
      <header class="text-center mb-6">
        <h1 class="text-4xl font-bold mb-2 bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">
          🏕️ 荒野生存
        </h1>
        <p class="text-gray-400">在恶劣的荒野中尽可能生存更久</p>
      </header>

      <div class="flex flex-wrap justify-center items-center gap-4 mb-6">
        <div class="bg-game-card/80 backdrop-blur px-6 py-3 rounded-xl border border-game-border">
          <span class="text-gray-400 text-sm">当前回合</span>
          <p class="text-2xl font-bold text-white tabular-nums">{{ state.turn }}</p>
        </div>
        <div class="bg-game-card/80 backdrop-blur px-6 py-3 rounded-xl border border-game-border">
          <span class="text-gray-400 text-sm">最高纪录</span>
          <p class="text-2xl font-bold text-yellow-400 tabular-nums">🏆 {{ highScore }}</p>
        </div>
        <div class="bg-game-card/80 backdrop-blur px-6 py-3 rounded-xl border border-game-border min-w-[180px]">
          <span class="text-gray-400 text-sm">当前区域</span>
          <p class="text-xl font-bold text-white flex items-center gap-2">
            <span>{{ currentRegionConfig.icon }}</span>
            <span>{{ currentRegionConfig.name }}</span>
          </p>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div class="lg:col-span-3 space-y-6">
          <StatusPanel
            :health="state.health"
            :hunger="state.hunger"
            :thirst="state.thirst"
            :wood="state.wood"
            :stone="state.stone"
          />
        </div>

        <div class="lg:col-span-5 space-y-6">
          <ActionButtons
            :can-gather-wood="canPerformAction('gatherWood')"
            :can-gather-stone="canPerformAction('gatherStone')"
            :can-hunt="canPerformAction('hunt')"
            :can-drink="canPerformAction('drink')"
            :disabled="state.isGameOver"
            :current-region="currentRegionConfig"
            :get-action-effects="getActionEffects"
            @gather-wood="gatherWood"
            @gather-stone="gatherStone"
            @hunt="hunt"
            @drink="drink"
          />
          <RegionSelector
            :current-region="state.currentRegion"
            :disabled="state.isGameOver"
            @travel="handleTravel"
          />
        </div>

        <div class="lg:col-span-4">
          <EventLog :logs="state.logs" />
        </div>
      </div>

      <footer class="mt-8 text-center text-gray-500 text-sm">
        <p>💡 提示：生命值归零或饥饿/口渴值满格则游戏结束 · 切换区域会消耗体力和资源</p>
      </footer>
    </div>

    <GameOverModal
      :show="state.isGameOver"
      :final-turn="state.turn"
      :high-score="highScore"
      :is-new-record="isNewRecord"
      @restart="restart"
    />
  </div>
</template>
