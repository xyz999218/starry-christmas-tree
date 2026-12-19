export const STATION_NAMES = ['暖光', '欢聚', '甜梦', '初雪', '星河', '烛光', '雪夜', '礼物', '极光', '晨星'];

export function stationName(index) {
  return STATION_NAMES[index] || `回忆 ${index + 1}`;
}
