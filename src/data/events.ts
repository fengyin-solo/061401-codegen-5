import type { RandomEvent, RegionConfig } from '@/types/game'

export const forestEvents: RandomEvent[] = [
  {
    id: 'forest_dead_tree',
    text: '你在森林深处发现了一棵枯死的参天大树！',
    type: 'good',
    effects: { wood: 15 },
  },
  {
    id: 'forest_berries',
    text: '森林的灌木丛中结满了野生浆果！',
    type: 'good',
    effects: { hunger: -18 },
  },
  {
    id: 'forest_mushrooms',
    text: '你找到了一片生长着可食用蘑菇的林地。',
    type: 'good',
    effects: { hunger: -10, health: 3 },
  },
  {
    id: 'forest_wolf',
    text: '一群野狼从灌木中窜出袭击了你！',
    type: 'bad',
    effects: { health: -20 },
  },
  {
    id: 'forest_trap',
    text: '你踩到了猎人遗留的捕兽夹！',
    type: 'bad',
    effects: { health: -12 },
  },
  {
    id: 'forest_abandoned_camp',
    text: '你发现了一处废弃的伐木营地，找到了一些物资。',
    type: 'good',
    effects: { wood: 10, stone: 3 },
  },
  {
    id: 'forest_falling_branch',
    text: '一根枯树枝从高处掉落砸中了你！',
    type: 'bad',
    effects: { health: -8 },
  },
  {
    id: 'forest_squirrel',
    text: '你成功捕获了一只肥硕的松鼠！',
    type: 'good',
    effects: { hunger: -15 },
  },
  {
    id: 'forest_beehive',
    text: '你不小心惊扰了蜂巢，被蜜蜂蛰了几下。',
    type: 'bad',
    effects: { health: -5, hunger: -5 },
  },
  {
    id: 'forest_peaceful',
    text: '林中鸟鸣阵阵，你感到心神宁静。',
    type: 'neutral',
    effects: { health: 3 },
  },
]

export const riverbankEvents: RandomEvent[] = [
  {
    id: 'river_fish_school',
    text: '你发现了一处鱼群聚集的浅滩！',
    type: 'good',
    effects: { hunger: -20 },
  },
  {
    id: 'river_clean_water',
    text: '河水清澈见底，你痛快地喝了个够。',
    type: 'good',
    effects: { thirst: -30 },
  },
  {
    id: 'river_slippery',
    text: '河边湿滑，你不小心摔进了河里！',
    type: 'bad',
    effects: { health: -6, thirst: -10 },
  },
  {
    id: 'river_crocodile',
    text: '河中窜出一只鳄鱼，你慌忙逃窜！',
    type: 'bad',
    effects: { health: -18 },
  },
  {
    id: 'river_driftwood',
    text: '河面上飘来大量被冲倒的枯木。',
    type: 'good',
    effects: { wood: 12 },
  },
  {
    id: 'river_stone_deposit',
    text: '河滩上堆积着被河水打磨光滑的石头。',
    type: 'good',
    effects: { stone: 10 },
  },
  {
    id: 'river_rain',
    text: '突然下起暴雨，你被淋得浑身湿透。',
    type: 'bad',
    effects: { health: -8, thirst: -12 },
  },
  {
    id: 'river_shellfish',
    text: '你在河滩的泥沙中挖出了不少贝类！',
    type: 'good',
    effects: { hunger: -12 },
  },
  {
    id: 'river_boat',
    text: '你发现了一艘废弃的小木船残骸。',
    type: 'good',
    effects: { wood: 8, stone: 2 },
  },
  {
    id: 'river_mosquito',
    text: '河边的蚊虫让你难以忍受。',
    type: 'bad',
    effects: { health: -3, hunger: 3 },
  },
]

export const mountainEvents: RandomEvent[] = [
  {
    id: 'mountain_stone_vein',
    text: '你在岩壁上发现了一处优质石矿脉！',
    type: 'good',
    effects: { stone: 18 },
  },
  {
    id: 'mountain_eagle',
    text: '一只金雕从高空俯冲袭击了你！',
    type: 'bad',
    effects: { health: -12 },
  },
  {
    id: 'mountain_snow',
    text: '山顶飘起了雪花，温度骤降。',
    type: 'bad',
    effects: { health: -10, wood: -6 },
  },
  {
    id: 'mountain_spring',
    text: '你找到了一处山间甘泉！',
    type: 'good',
    effects: { thirst: -25, health: 5 },
  },
  {
    id: 'mountain_goat',
    text: '你遇到了一只迷路的山羊并捕获了它！',
    type: 'good',
    effects: { hunger: -25 },
  },
  {
    id: 'mountain_rockslide',
    text: '高处发生了小型落石，你被砸中了！',
    type: 'bad',
    effects: { health: -15 },
  },
  {
    id: 'mountain_cave',
    text: '你发现了一个隐秘的山洞，里面有前人遗留的物资！',
    type: 'good',
    effects: { stone: 8, wood: 6, hunger: -10 },
  },
  {
    id: 'mountain_scorpion',
    text: '石头缝里窜出一只蝎子，你被蛰了！',
    type: 'bad',
    effects: { health: -10 },
  },
  {
    id: 'mountain_ore',
    text: '你发现了富含矿物的岩石层！',
    type: 'good',
    effects: { stone: 12 },
  },
  {
    id: 'mountain_view',
    text: '站在山顶俯瞰大地，你感到心旷神怡。',
    type: 'neutral',
    effects: { health: 6 },
  },
]

export const randomEvents: RandomEvent[] = [
  ...forestEvents,
  ...riverbankEvents,
  ...mountainEvents,
  {
    id: 'find_berries',
    text: '你发现了一丛野生浆果！',
    type: 'good',
    effects: { hunger: -12 },
  },
  {
    id: 'cold_weather',
    text: '天气突然变冷，你消耗了更多体力和木材取暖。',
    type: 'bad',
    effects: { health: -5, wood: -4 },
  },
  {
    id: 'food_poisoning',
    text: '你吃了不干净的东西，感觉有些不适。',
    type: 'bad',
    effects: { health: -8, hunger: 8 },
  },
  {
    id: 'peaceful_night',
    text: '平静的一天，什么也没有发生。',
    type: 'neutral',
    effects: {},
  },
  {
    id: 'sunny',
    text: '今天阳光明媚，你感觉精神焕发。',
    type: 'good',
    effects: { health: 5 },
  },
]

export const regionConfigs: Record<string, RegionConfig> = {
  forest: {
    id: 'forest',
    name: '幽深森林',
    icon: '🌲',
    description: '林木茂密，木材资源丰富，适合打猎和采集木材',
    bgGradient: 'from-green-900/50 via-emerald-900/40 to-green-950/50',
    accentColor: 'green',
    actionModifiers: {
      gatherWood: { wood: 5, health: -2 },
      gatherStone: { stone: -3, health: 3 },
      hunt: { hunger: -5, health: 3 },
      drink: { thirst: 3 },
    },
    travelCost: { health: -5, hunger: 4, thirst: 4 },
    regionEvents: forestEvents,
  },
  riverbank: {
    id: 'riverbank',
    name: '蜿蜒河岸',
    icon: '🏞️',
    description: '水源充足，鱼虾丰富，容易获取水和漂流的木材',
    bgGradient: 'from-blue-900/50 via-cyan-900/40 to-blue-950/50',
    accentColor: 'blue',
    actionModifiers: {
      gatherWood: { wood: 3, health: 2 },
      gatherStone: { stone: 3 },
      hunt: { hunger: 3, thirst: -3 },
      drink: { thirst: -10, health: 2 },
    },
    travelCost: { health: -3, hunger: 3, thirst: 2 },
    regionEvents: riverbankEvents,
  },
  mountain: {
    id: 'mountain',
    name: '险峻山地',
    icon: '⛰️',
    description: '岩石遍布，矿产丰富，石料获取效率高但风险较大',
    bgGradient: 'from-gray-800/50 via-stone-800/40 to-slate-900/50',
    accentColor: 'slate',
    actionModifiers: {
      gatherWood: { wood: -2, health: 2 },
      gatherStone: { stone: 5, health: -3 },
      hunt: { hunger: 5, health: -5 },
      drink: { thirst: 5 },
    },
    travelCost: { health: -8, hunger: 5, thirst: 5 },
    regionEvents: mountainEvents,
  },
}
