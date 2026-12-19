export const STATION_NAMES = ['暖光', '欢聚', '甜梦', '初雪', '星河', '烛光', '雪夜', '礼物', '极光', '晨星'];

export function stationName(index) {
  return STATION_NAMES[index] || `回忆 ${index + 1}`;
}

/**
 * Sample photos are downloaded Pexels photos (free to use, see README for
 * credits). They make the first visit feel warm before personal photos are
 * added.
 */
export const SAMPLE_PHOTOS = [
  { id: 'sample-01', file: '01-warm-gathering.jpg', caption: '在一起的冬天' },
  { id: 'sample-02', file: '02-tiny-you.jpg', caption: '小小的你' },
  { id: 'sample-03', file: '03-friends.jpg', caption: '和你们在一起' },
  { id: 'sample-04', file: '04-joy.jpg', caption: '圣诞快乐' },
  { id: 'sample-05', file: '05-cocoa.jpg', caption: '热可可的甜' },
  { id: 'sample-06', file: '06-cozy-evening.jpg', caption: '沙发上的冬天' },
  { id: 'sample-07', file: '07-snowy-tree.jpg', caption: '雪夜里的树' },
  { id: 'sample-08', file: '08-first-snow.jpg', caption: '初雪落枝头' },
];

export function samplePhotoUrl(file) {
  return new URL(`samples/${file}`, document.baseURI).href;
}
