export type RegionType = 'forest' | 'riverbank' | 'mountain'

export interface Region {
  id: RegionType
  name: string
  icon: string
  description: string
  bgGradient: string
  accentColor: string
}

export interface GameState {
  health: number
  hunger: number
  thirst: number
  wood: number
  stone: number
  turn: number
  isGameOver: boolean
  logs: LogEntry[]
  currentRegion: RegionType
}

export interface LogEntry {
  id: number
  text: string
  type: 'action' | 'event' | 'system' | 'good' | 'bad' | 'region'
  turn: number
  region?: RegionType
}

export interface RandomEvent {
  id: string
  text: string
  type: 'good' | 'bad' | 'neutral'
  effects: {
    health?: number
    hunger?: number
    thirst?: number
    wood?: number
    stone?: number
  }
}

export type ActionType = 'gatherWood' | 'gatherStone' | 'hunt' | 'drink'

export interface ActionEffect {
  health?: number
  hunger?: number
  thirst?: number
  wood?: number
  stone?: number
}

export interface RegionConfig {
  id: RegionType
  name: string
  icon: string
  description: string
  bgGradient: string
  accentColor: string
  actionModifiers: Record<ActionType, ActionEffect>
  travelCost: ActionEffect
  regionEvents: RandomEvent[]
}
