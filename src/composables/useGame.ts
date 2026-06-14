import { ref, computed, watch } from 'vue'
import type { GameState, LogEntry, RandomEvent, ActionType, ActionEffect, RegionType, RegionConfig } from '@/types/game'
import { randomEvents, regionConfigs } from '@/data/events'

const STORAGE_KEY_HIGH_SCORE = 'survival_game_high_score'
const MAX_STAT = 100

const baseActionEffects: Record<ActionType, ActionEffect> = {
  gatherWood: { health: -5, hunger: 5, thirst: 3, wood: 10, stone: 0 },
  gatherStone: { health: -8, hunger: 6, thirst: 4, wood: 0, stone: 8 },
  hunt: { health: 15, hunger: -20, thirst: 5, wood: -5, stone: 0 },
  drink: { health: 0, hunger: 2, thirst: -25, wood: -3, stone: 0 },
}

const actionNames: Record<ActionType, string> = {
  gatherWood: '采集木头',
  gatherStone: '采集石头',
  hunt: '打猎',
  drink: '喝水',
}

function mergeEffects(base: ActionEffect, modifier: ActionEffect): ActionEffect {
  const result: ActionEffect = { ...base }
  const keys: (keyof ActionEffect)[] = ['health', 'hunger', 'thirst', 'wood', 'stone']
  for (const key of keys) {
    if (modifier[key] !== undefined) {
      result[key] = (result[key] || 0) + (modifier[key] || 0)
    }
  }
  return result
}

export function useGame() {
  const state = ref<GameState>({
    health: 80,
    hunger: 30,
    thirst: 30,
    wood: 10,
    stone: 5,
    turn: 0,
    isGameOver: false,
    logs: [],
    currentRegion: 'forest',
  })

  const highScore = ref<number>(0)
  let logIdCounter = 0

  const canAct = computed(() => !state.value.isGameOver)

  const currentRegionConfig = computed<RegionConfig>(() => {
    return regionConfigs[state.value.currentRegion]
  })

  function getActionEffects(action: ActionType): ActionEffect {
    const base = baseActionEffects[action]
    const modifier = currentRegionConfig.value.actionModifiers[action]
    return mergeEffects(base, modifier)
  }

  function loadHighScore() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_HIGH_SCORE)
      if (saved) {
        highScore.value = parseInt(saved, 10) || 0
      }
    } catch (e) {
      highScore.value = 0
    }
  }

  function saveHighScore() {
    if (state.value.turn > highScore.value) {
      highScore.value = state.value.turn
      try {
        localStorage.setItem(STORAGE_KEY_HIGH_SCORE, String(highScore.value))
      } catch (e) {
        // ignore
      }
    }
  }

  function addLog(text: string, type: LogEntry['type'] = 'action', region?: RegionType) {
    state.value.logs.unshift({
      id: ++logIdCounter,
      text,
      type,
      turn: state.value.turn,
      region,
    })
    if (state.value.logs.length > 50) {
      state.value.logs.pop()
    }
  }

  function clampStat(value: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, value))
  }

  function applyEffects(effects: ActionEffect) {
    if (effects.health !== undefined) {
      state.value.health = clampStat(state.value.health + effects.health, 0, MAX_STAT)
    }
    if (effects.hunger !== undefined) {
      state.value.hunger = clampStat(state.value.hunger + effects.hunger, 0, MAX_STAT)
    }
    if (effects.thirst !== undefined) {
      state.value.thirst = clampStat(state.value.thirst + effects.thirst, 0, MAX_STAT)
    }
    if (effects.wood !== undefined) {
      state.value.wood = Math.max(0, state.value.wood + effects.wood)
    }
    if (effects.stone !== undefined) {
      state.value.stone = Math.max(0, state.value.stone + effects.stone)
    }
  }

  function getRandomEvent(): RandomEvent {
    const regionEvents = currentRegionConfig.value.regionEvents
    const useRegionEvent = Math.random() < 0.7
    if (useRegionEvent && regionEvents.length > 0) {
      const index = Math.floor(Math.random() * regionEvents.length)
      return regionEvents[index]
    }
    const index = Math.floor(Math.random() * randomEvents.length)
    return randomEvents[index]
  }

  function checkGameOver() {
    if (state.value.health <= 0 || state.value.hunger >= MAX_STAT || state.value.thirst >= MAX_STAT) {
      state.value.isGameOver = true
      saveHighScore()
      addLog('你没能在荒野中生存下来...', 'system')
    }
  }

  function canPerformAction(action: ActionType): boolean {
    if (state.value.isGameOver) return false
    const effects = getActionEffects(action)
    if (effects.wood !== undefined && state.value.wood + effects.wood < 0) {
      return false
    }
    if (effects.stone !== undefined && state.value.stone + effects.stone < 0) {
      return false
    }
    return true
  }

  function canTravelTo(region: RegionType): boolean {
    if (state.value.isGameOver) return false
    if (region === state.value.currentRegion) return false
    const cost = regionConfigs[region].travelCost
    const tempState = {
      health: state.value.health + (cost.health || 0),
      hunger: state.value.hunger + (cost.hunger || 0),
      thirst: state.value.thirst + (cost.thirst || 0),
    }
    return tempState.health > 0 && tempState.hunger < MAX_STAT && tempState.thirst < MAX_STAT
  }

  function performAction(action: ActionType) {
    if (!canPerformAction(action)) return

    const effects = getActionEffects(action)
    applyEffects(effects)
    state.value.turn++

    addLog(`第 ${state.value.turn} 回合：${actionNames[action]}`, 'action', state.value.currentRegion)

    const event = getRandomEvent()
    applyEffects(event.effects)

    const eventLogType = event.type === 'good' ? 'good' : event.type === 'bad' ? 'bad' : 'event'
    addLog(event.text, eventLogType, state.value.currentRegion)

    checkGameOver()
  }

  function travelTo(region: RegionType) {
    if (!canTravelTo(region)) return

    const config = regionConfigs[region]
    applyEffects(config.travelCost)
    state.value.currentRegion = region
    state.value.turn++

    addLog(`第 ${state.value.turn} 回合：你前往了${config.name} ${config.icon}`, 'region', region)

    const welcomeEvent: RandomEvent | null =
      Math.random() < 0.4
        ? {
            id: `travel_${region}_${Date.now()}`,
            text: `初到${config.name}，你环顾四周，观察环境。`,
            type: 'neutral',
            effects: {},
          }
        : null

    if (welcomeEvent) {
      addLog(welcomeEvent.text, 'event', region)
    }

    checkGameOver()
  }

  function gatherWood() {
    performAction('gatherWood')
  }

  function gatherStone() {
    performAction('gatherStone')
  }

  function hunt() {
    performAction('hunt')
  }

  function drink() {
    performAction('drink')
  }

  function restart() {
    state.value = {
      health: 80,
      hunger: 30,
      thirst: 30,
      wood: 10,
      stone: 5,
      turn: 0,
      isGameOver: false,
      logs: [],
      currentRegion: 'forest',
    }
    logIdCounter = 0
    const initRegion = regionConfigs[state.value.currentRegion]
    addLog('你醒来发现自己身处荒野中，需要想办法生存下去...', 'system')
    addLog(`你目前所在的区域是：${initRegion.name} ${initRegion.icon}`, 'region', state.value.currentRegion)
  }

  loadHighScore()
  const initRegion = regionConfigs[state.value.currentRegion]
  addLog('你醒来发现自己身处荒野中，需要想办法生存下去...', 'system')
  addLog(`你目前所在的区域是：${initRegion.name} ${initRegion.icon}`, 'region', state.value.currentRegion)

  return {
    state,
    highScore,
    canAct,
    currentRegionConfig,
    canPerformAction,
    canTravelTo,
    getActionEffects,
    gatherWood,
    gatherStone,
    hunt,
    drink,
    travelTo,
    restart,
  }
}
