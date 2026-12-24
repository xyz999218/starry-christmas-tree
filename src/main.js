import './style.css';
import { Stage } from './stage.js';
import { CameraGestureController, describeCameraError } from './gesture.js';
import { DEFAULT_GESTURE_OPTIONS } from './gesture-mapping.js';
import {
  MAX_PHOTOS,
  MIN_STATIONS,
  allocateStation,
  countByStation,
  findPopulatedStation,
  placeLoadedPhoto,
  stationIndexForAngle,
  trimTrailingEmptyStations,
} from './photo-model.js';
import {
  MAX_CAPTION_LENGTH,
  cleanCaption,
  fileToMedia,
  isMediaFile,
  loadImage,
  newId,
} from './image-utils.js';
import {
  deletePhotoRecord,
  loadSavedPhotos,
  loadVideoBlob,
  savePhotoRecord,
} from './photo-store.js';
import {
  MAX_GIFT_FILE_BYTES,
  createGiftPackage,
  parseGiftPackage,
  suggestedGiftFilename,
} from './gift-package.js';
import {
  MAX_LINK_MEDIA_BYTES,
  LINK_GIFT_FORMAT,
  buildLinkManifest,
  encodeLinkCode,
  estimateLinkBytes,
  fetchLinkGift,
  linkGiftUrl,
  readLinkCodeFromHash,
  uploadLinkMedia,
} from './link-gift.js';
import { TAU, clamp, mod } from './utils.js';

const $ = (selector) => document.querySelector(selector);

const dom = {
  stage: $('#stage'),
  boot: $('#boot'),
  musicGate: $('#music-gate'),
  musicGateTitle: $('#music-gate-title'),
  musicGateText: $('#music-gate-text'),
  musicGateStart: $('#music-gate-start'),
  musicGateSkip: $('#music-gate-skip'),
  musicGateStatus: $('#music-gate-status'),
  skipTreeShow: $('#skip-tree-show'),
  merryChristmas: $('#merry-christmas'),
  giftDedication: $('#gift-dedication'),
  giftDedicationTo: $('#gift-dedication-to'),
  giftDedicationTitle: $('#gift-dedication-title'),
  giftDedicationMessage: $('#gift-dedication-message'),
  giftDedicationFrom: $('#gift-dedication-from'),
  entrance: $('#entrance'),
  entranceError: $('#entrance-error'),
  enterCamera: $('#enter-camera'),
  enterBrowse: $('#enter-browse'),
  enterGift: $('#enter-gift'),
  btnUpload: $('#btn-upload'),
  btnGift: $('#btn-gift'),
  btnMusic: $('#btn-music'),
  btnCamera: $('#btn-camera'),
  btnTheme: $('#btn-theme'),
  enterTheme: $('#enter-theme'),
  themeModal: $('#theme-modal'),
  themeClose: $('#theme-close'),
  bgMusic: $('#bg-music'),
  btnManage: $('#btn-manage'),
  btnFullscreen: $('#btn-fullscreen'),
  fileInput: $('#file-input'),
  photoCount: $('#photo-count'),
  stageHint: $('#stage-hint'),
  prevStation: $('#prev-station'),
  nextStation: $('#next-station'),
  zoomOut: $('#zoom-out'),
  zoomIn: $('#zoom-in'),
  zoomReadout: $('#zoom-readout'),
  cameraPanel: $('#camera-panel'),
  cameraIdle: $('#camera-idle'),
  cameraLoading: $('#camera-loading'),
  cameraLoadingTitle: $('#camera-loading-title'),
  cameraLoadingText: $('#camera-loading-text'),
  cameraLive: $('#camera-live'),
  camStatus: $('#cam-status'),
  camMedia: $('#cam-media'),
  camVideo: $('#cam-video'),
  camCanvas: $('#cam-canvas'),
  cameraError: $('#camera-error'),
  cameraErrorText: $('#camera-error-text'),
  startCamera: $('#start-camera'),
  stopCamera: $('#stop-camera'),
  hideCameraPreview: $('#hide-camera-preview'),
  showCameraPreview: $('#show-camera-preview'),
  retryCamera: $('#retry-camera'),
  dismissCameraError: $('#dismiss-camera-error'),
  gestureSelection: $('#gesture-selection'),
  gestureThumb: $('#gesture-thumb'),
  gestureSelectionLabel: $('#gesture-selection-label'),
  gestureSelectionHint: $('#gesture-selection-hint'),
  gestureSelectionStop: $('#gesture-selection-stop'),
  lightbox: $('#lightbox'),
  lightboxViewport: $('.lb-media-viewport'),
  lightboxStage: $('.lb-photo-stage'),
  lightboxImg: $('#lightbox-img'),
  lightboxVideo: $('#lightbox-video'),
  lightboxCaption: $('#lightbox-caption'),
  lightboxCount: $('#lightbox-count'),
  lightboxStation: $('#lightbox-station'),
  lightboxClose: $('#lightbox-close'),
  lightboxPrev: $('#lightbox-prev'),
  lightboxNext: $('#lightbox-next'),
  lightboxDelete: $('#lightbox-delete'),
  manageModal: $('#manage-modal'),
  manageList: $('#manage-list'),
  manageSummary: $('#manage-summary'),
  manageClose: $('#manage-close'),
  manageCancel: $('#manage-cancel'),
  manageSelectAll: $('#manage-select-all'),
  manageDelete: $('#manage-delete'),
  giftModal: $('#gift-modal'),
  giftClose: $('#gift-close'),
  giftCancel: $('#gift-cancel'),
  giftSummary: $('#gift-summary'),
  giftExport: $('#gift-export'),
  giftExportStatus: $('#gift-export-status'),
  giftImport: $('#gift-import'),
  giftFileInput: $('#gift-file-input'),
  giftName: $('#gift-name'),
  giftTo: $('#gift-to'),
  giftFrom: $('#gift-from'),
  giftMessage: $('#gift-message'),
  giftNote: $('#gift-note'),
  giftCloudCreate: $('#gift-cloud-create'),
  giftCloudNew: $('#gift-cloud-new'),
  giftCloudResult: $('#gift-cloud-result'),
  giftCloudStatus: $('#gift-cloud-status'),
  giftLink: $('#gift-link'),
  giftCopy: $('#gift-copy'),
  dropOverlay: $('#drop-overlay'),
  toast: $('#toast'),
  fatal: $('#fatal'),
  fatalText: $('#fatal-text'),
};

const state = {
  photos: [],
  stationCount: 4,
  activeStation: 0,
  uiStationCount: 0,
  entranceOpen: true,
  treeShowActive: false,
  autoEnterAfterTreeShow: false,
  audioGateOpen: false,
  gateBusy: false,
  initialExperienceStarted: false,
  pendingSharedGiftShow: false,
  linkHydrating: false,
  bootGiftLink: false,
  bootLinkPromise: null,
  resolveBootLink: null,
  bootLinkFailed: false,
  treeTheme: 'silver',
  themeOpen: false,
  cameraPhase: 'idle',
  cameraError: null,
  cameraPreviewHidden: true,
  lightboxPhotoId: null,
  lightboxReturnFocus: null,
  lightboxVideoToken: 0,
  lightboxZoom: 1,
  lightboxPanX: 0,
  lightboxPanY: 0,
  lightboxDrag: null,
  gestureRotationAccum: 0,
  gestureRotationSign: 0,
  gestureCooldownUntil: 0,
  manageSelection: new Set(),
  manageOpen: false,
  giftOpen: false,
  giftBusy: false,
  giftMeta: null,
  cloud: null,
  cloudBusy: false,
  cloudPending: false,
  treeReplacing: false,
  uploadBusy: false,
  persistFailed: false,
  musicEnabled: true,
  hintDismissed: false,
  gestureLabel: '',
  selectedPhotoId: null,
  debug: new URLSearchParams(window.location.search).has('debug'),
};

let stage = null;
let camera = null;

let toastTimer = null;
let hintTimer = null;
let captionDebounce = null;
let captionEditingId = null;
let lightboxEnterTimer = null;
let dragDepth = 0;
let animationStarted = false;

const LIGHTBOX_ZOOM_MAX = 4;
const LIGHTBOX_PHOTO_PADDING = 24;
/** After a two-finger wave exits the viewer, ignore the trailing wave. */
const VIEWER_EXIT_COOLDOWN_MS = 450;
/** One click of the left/right controls turns the tree by a fixed arc. */
const TURN_BUTTON_STEP = TAU / 16;
const GIFT_META_STORAGE_KEY = 'starry-night-gift-meta-v1';
const TREE_THEME_STORAGE_KEY = 'starry-night-tree-theme-v1';
const TREE_THEMES = {
  silver: { label: '银白流光' },
  classic: { label: '星夜暖金' },
};

function normalizeTreeTheme(theme) {
  return theme === 'classic' ? 'classic' : 'silver';
}

function readTreeThemePreference() {
  try {
    return normalizeTreeTheme(window.localStorage.getItem(TREE_THEME_STORAGE_KEY));
  } catch {
    return 'silver';
  }
}

function saveTreeThemePreference() {
  try {
    window.localStorage.setItem(TREE_THEME_STORAGE_KEY, state.treeTheme);
  } catch {
    // Private mode may reject localStorage; the switch still works for this visit.
  }
}

function prefersReducedMotion() {
  return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
}

function updateThemeUi() {
  const current = state.treeTheme;
  const label = TREE_THEMES[current]?.label || TREE_THEMES.silver.label;
  document.querySelectorAll('[data-tree-theme]').forEach((button) => {
    const active = button.dataset.treeTheme === current;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  if (dom.btnTheme) {
    dom.btnTheme.title = `切换树样式（当前：${label}）`;
    dom.btnTheme.setAttribute('aria-label', `切换树样式，当前：${label}`);
  }
}

function openThemeModal() {
  if (state.lightboxPhotoId || state.manageOpen || state.giftOpen || state.themeOpen) return;
  state.themeOpen = true;
  state.themeReturnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  updateThemeUi();
  dom.themeModal.classList.add('is-open');
  dom.themeModal.setAttribute('aria-hidden', 'false');
  setStageInteractionEnabled();
  resetGestureRotationBudget();
  window.requestAnimationFrame(() => {
    dom.themeClose.focus({ preventScroll: true });
  });
}

function closeThemeModal({ restoreFocus = true } = {}) {
  if (!state.themeOpen) return;
  state.themeOpen = false;
  dom.themeModal.classList.remove('is-open');
  dom.themeModal.setAttribute('aria-hidden', 'true');
  setStageInteractionEnabled();
  if (restoreFocus) {
    const target = state.themeReturnFocus && document.contains(state.themeReturnFocus)
      ? state.themeReturnFocus
      : (state.entranceOpen ? dom.enterTheme : dom.btnTheme);
    if (target && document.contains(target) && typeof target.focus === 'function') {
      target.focus({ preventScroll: true });
    }
  }
  state.themeReturnFocus = null;
}

/**
 * Switch the visible tree style while keeping the global photo layout,
 * gestures and UI untouched. If we are still on the welcome page and choose
 * "银白流光", its 9.8s particle opening plays; from inside the scene the new
 * tree appears in its steady state immediately.
 */
function applyTreeTheme(theme) {
  const next = normalizeTreeTheme(theme);
  if (next === state.treeTheme) {
    updateThemeUi();
    return false;
  }
  if (state.treeShowActive) finishTreeShowUi();
  if (!stage || !stage.setTreeTheme(next)) {
    updateThemeUi();
    return false;
  }
  state.treeTheme = next;
  saveTreeThemePreference();
  if (next === 'silver' && state.entranceOpen && !prefersReducedMotion()) {
    // Replay the particle opening from the welcome page.
    dom.entrance.hidden = false;
    dom.entrance.classList.remove('is-closed');
    dom.entrance.setAttribute('aria-hidden', 'false');
    state.treeShowActive = true;
    document.body.classList.add('tree-show-active');
    dom.merryChristmas.classList.remove('is-visible');
    stage.startTreeShow();
    renderGiftDedication();
    dom.skipTreeShow.setAttribute('aria-hidden', 'false');
  } else {
    state.treeShowActive = false;
    document.body.classList.remove('tree-show-active');
    if (state.treeTheme === 'silver') stage.finishTreeShow();
    dom.merryChristmas.classList.add('is-visible');
    updateGiftDedicationProgress(1);
  }
  updateThemeUi();
  showToast(next === 'classic' ? '已换成「星夜暖金」' : '已换成「银白流光」', 2600);
  return true;
}

// ---------------------------------------------------------------------------
// Small UI helpers
// ---------------------------------------------------------------------------

function findPhoto(photoId) {
  return state.photos.find((photo) => photo.id === photoId) || null;
}

function showToast(message, duration = 3400) {
  if (!dom.toast) return;
  window.clearTimeout(toastTimer);
  dom.toast.textContent = message;
  dom.toast.classList.add('is-visible');
  toastTimer = window.setTimeout(() => {
    dom.toast.classList.remove('is-visible');
  }, duration);
}

function dismissHint() {
  if (state.hintDismissed) return;
  state.hintDismissed = true;
  dom.stageHint.classList.add('is-hidden');
  window.clearTimeout(hintTimer);
}

function startHintTimer() {
  window.clearTimeout(hintTimer);
  if (state.hintDismissed) return;
  hintTimer = window.setTimeout(() => dismissHint(), 12000);
}

function updateCountsUi() {
  const count = state.photos.length;
  dom.photoCount.textContent = `${count} 颗回忆星`;
  renderGiftNote();
}

function updateZoomUi(scale) {
  const percent = Math.round(scale * 100);
  dom.zoomReadout.textContent = `${percent}%`;
  dom.zoomReadout.classList.toggle('is-custom', percent !== 100);
  dom.zoomReadout.setAttribute('aria-label', `当前视图放大 ${percent}%，点击恢复 100%`);
}

// ---------------------------------------------------------------------------
// Background music: the user-supplied studio "Jingle Bells" recording (see README)
// ---------------------------------------------------------------------------

const MUSIC_VOLUME = 0.2;
const MUSIC_PREF_KEY = 'starry-night-music-v1';
let musicFadeToken = 0;

function readMusicPreference() {
  try {
    return window.localStorage.getItem(MUSIC_PREF_KEY) !== 'off';
  } catch {
    return true;
  }
}

function saveMusicPreference() {
  try {
    window.localStorage.setItem(MUSIC_PREF_KEY, state.musicEnabled ? 'on' : 'off');
  } catch {
    // Private mode may reject localStorage; the toggle still works for this visit.
  }
}

function updateMusicUi() {
  if (!dom.btnMusic) return;
  const on = state.musicEnabled;
  dom.btnMusic.classList.toggle('is-on', on);
  dom.btnMusic.classList.toggle('is-off', !on);
  dom.btnMusic.setAttribute('aria-pressed', String(on));
  dom.btnMusic.setAttribute('aria-label', `背景音乐：${on ? '开' : '关'}`);
  dom.btnMusic.title = on ? '关闭背景音乐' : '开启背景音乐';
}

function fadeMusicTo(target, duration = 900, done = null) {
  const audio = dom.bgMusic;
  if (!audio) return;
  const token = ++musicFadeToken;
  const start = audio.volume;
  const started = performance.now();
  const tick = (now) => {
    if (token !== musicFadeToken) return;
    const progress = duration <= 0 ? 1 : Math.min(1, (now - started) / duration);
    const eased = progress * progress * (3 - 2 * progress);
    audio.volume = clamp(start + (target - start) * eased, 0, 1);
    if (progress < 1) window.requestAnimationFrame(tick);
    else if (done) done();
  };
  window.requestAnimationFrame(tick);
}

async function startMusicIfEnabled({ force = false } = {}) {
  const audio = dom.bgMusic;
  if (!audio || !state.musicEnabled) return false;
  if (!audio.paused) {
    if (audio.volume < MUSIC_VOLUME - 0.02) fadeMusicTo(MUSIC_VOLUME, 500);
    return true;
  }
  musicFadeToken += 1;
  audio.volume = 0;
  try {
    await audio.play();
  } catch {
    // Autoplay policies can block the first attempt. Keep the preference on;
    // the next pointer/key gesture retries once the browser allows audio.
    return false;
  }
  if (!state.musicEnabled) {
    audio.pause();
    return false;
  }
  fadeMusicTo(MUSIC_VOLUME, 1400);
  return true;
}

function stopMusic() {
  const audio = dom.bgMusic;
  if (!audio) return;
  if (audio.paused) {
    audio.volume = 0;
    return;
  }
  fadeMusicTo(0, 650, () => {
    if (!state.musicEnabled) audio.pause();
  });
}

async function toggleMusic() {
  state.musicEnabled = !state.musicEnabled;
  saveMusicPreference();
  updateMusicUi();
  if (state.musicEnabled) {
    const started = await startMusicIfEnabled({ force: true });
    if (!started) showToast('浏览器暂时不允许播放，点一下页面任意位置就会继续。', 3200);
    else showToast('背景音乐已开启', 2200);
  } else {
    stopMusic();
    showToast('背景音乐已关闭', 2200);
  }
}

function handleMusicError() {
  if (!dom.bgMusic) return;
  state.musicEnabled = false;
  saveMusicPreference();
  updateMusicUi();
  showToast('背景音乐没有加载成功，已切换为静音。', 3800);
}

function unlockMusicFromGesture() {
  if (state.audioGateOpen) return;
  if (state.musicEnabled) startMusicIfEnabled({ force: true }).catch(() => {});
}

function syncStationUi(stationCount, activeIndex) {
  updateCountsUi();
  if (state.lightboxPhotoId) updateLightboxMeta();
}

function handleStationChange(index, stationCount) {
  state.activeStation = index;
  state.stationCount = stationCount;
  syncStationUi(stationCount, index);
}

function handleZoomChange(scale) {
  updateZoomUi(scale);
}

function handlePhotoClick(photoId) {
  openLightbox(photoId);
}

function handlePhotoMove(photoId, placement, final) {
  if (!stage || !placement) return;
  const photo = findPhoto(photoId);
  if (!photo) return;
  if (!Number.isFinite(placement.angle) || !Number.isFinite(placement.y)) return;

  const angle = mod(placement.angle, TAU);
  const y = clamp(placement.y, 1.55, 7.4);
  photo.placement = { angle, y };
  photo.station = stationIndexForAngle(angle, state.stationCount);
  // Move only this star; never reflow the other photos while dragging.
  stage.movePhotoCard(photo);

  if (final && !photo.sample) {
    persistPhoto(photo).then((saved) => {
      if (!saved) {
        state.persistFailed = true;
        showToast('新位置没保存成功，刷新后这段回忆会回到原处');
      }
    });
  }
}

function setStageInteractionEnabled() {
  if (!stage) return;
  stage.setInputEnabled(!state.entranceOpen && !state.lightboxPhotoId && !state.manageOpen && !state.giftOpen && !state.themeOpen);
}

// ---------------------------------------------------------------------------
// Batch manager
// ---------------------------------------------------------------------------

function updateManageUi() {
  const total = state.photos.length;
  const selected = state.manageSelection.size;
  dom.manageSummary.textContent = total === 0
    ? '现在还没有回忆星，回到树上添加照片或视频吧。'
    : selected > 0
      ? `已选 ${selected} / ${total} 段回忆`
      : `共 ${total} 段回忆，勾选后可以一起取下`;
  dom.manageDelete.disabled = selected === 0;
  dom.manageDelete.textContent = selected > 0 ? `取下所选 (${selected})` : '取下所选';
  dom.manageSelectAll.disabled = total === 0;
  dom.manageSelectAll.textContent = total > 0 && selected === total ? '取消全选' : '全选';
}

function renderManageList() {
  for (const id of [...state.manageSelection]) {
    if (!findPhoto(id)) state.manageSelection.delete(id);
  }
  dom.manageList.replaceChildren();
  if (state.photos.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'manage-empty';
    empty.textContent = '树上的回忆星都被取下来了，重新添加一段回忆吧。';
    dom.manageList.append(empty);
    updateManageUi();
    return;
  }

  const fragment = document.createDocumentFragment();
  for (const photo of state.photos) {
    const item = document.createElement('label');
    item.className = 'manage-item';
    item.dataset.photoId = photo.id;

    const check = document.createElement('input');
    check.type = 'checkbox';
    check.className = 'manage-check';
    check.checked = state.manageSelection.has(photo.id);
    check.setAttribute('aria-label', `选择：${photo.caption || '我们的回忆'}`);

    const thumb = document.createElement('span');
    thumb.className = 'manage-thumb';
    const image = document.createElement('img');
    image.src = photo.src;
    image.alt = '';
    image.loading = 'lazy';
    image.decoding = 'async';
    thumb.append(image);
    const badge = document.createElement('span');
    badge.className = 'manage-badge';
    badge.textContent = photo.kind === 'video' ? '视频' : '照片';
    thumb.append(badge);

    const copy = document.createElement('span');
    copy.className = 'manage-copy';
    const title = document.createElement('strong');
    title.textContent = photo.caption || '我们的回忆';
    const meta = document.createElement('small');
    meta.textContent = photo.kind === 'video' ? '视频回忆' : '照片回忆';
    copy.append(title, meta);

    item.append(check, thumb, copy);
    item.classList.toggle('is-selected', check.checked);
    fragment.append(item);
  }
  dom.manageList.append(fragment);
  updateManageUi();
}

function openManageModal() {
  if (state.entranceOpen) return;
  if (state.lightboxPhotoId) closeLightbox({ restoreFocus: false });
  state.manageOpen = true;
  state.manageSelection.clear();
  renderManageList();
  dom.manageModal.classList.add('is-open');
  dom.manageModal.setAttribute('aria-hidden', 'false');
  setStageInteractionEnabled();
  resetGestureRotationBudget();
  window.requestAnimationFrame(() => {
    dom.manageClose.focus({ preventScroll: true });
  });
}

function closeManageModal({ restoreFocus = true } = {}) {
  if (!state.manageOpen) return;
  state.manageOpen = false;
  state.manageSelection.clear();
  dom.manageModal.classList.remove('is-open');
  dom.manageModal.setAttribute('aria-hidden', 'true');
  setStageInteractionEnabled();
  if (restoreFocus && dom.btnManage && document.contains(dom.btnManage)) {
    dom.btnManage.focus({ preventScroll: true });
  }
}

// ---------------------------------------------------------------------------
// Gift packages: export this whole tree, or receive someone else's tree
// ---------------------------------------------------------------------------

function readStoredGiftMeta() {
  try {
    const raw = window.localStorage.getItem(GIFT_META_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    const meta = {
      title: typeof parsed.title === 'string' ? parsed.title.trim().slice(0, 40) : '',
      from: typeof parsed.from === 'string' ? parsed.from.trim().slice(0, 24) : '',
      to: typeof parsed.to === 'string' ? parsed.to.trim().slice(0, 24) : '',
      message: typeof parsed.message === 'string' ? parsed.message.trim().slice(0, 180) : '',
    };
    return meta.title || meta.from || meta.to || meta.message ? meta : null;
  } catch {
    return null;
  }
}

function writeStoredGiftMeta(meta) {
  try {
    if (!meta) window.localStorage.removeItem(GIFT_META_STORAGE_KEY);
    else window.localStorage.setItem(GIFT_META_STORAGE_KEY, JSON.stringify(meta));
  } catch {
    // Private browsing can disable localStorage; the gift file itself still works.
  }
}

function clearGiftMeta() {
  state.giftMeta = null;
  writeStoredGiftMeta(null);
  renderGiftNote();
}

function renderGiftNote() {
  renderGiftDedication();
  if (!dom.giftNote) return;
  const meta = state.giftMeta;
  if (!meta || (!meta.title && !meta.from && !meta.to && !meta.message)) {
    dom.giftNote.replaceChildren();
    dom.giftNote.classList.add('is-hidden');
    return;
  }
  const header = meta.from || meta.to
    ? `${meta.from || '一位朋友'} 送给 ${meta.to || '你'}`
    : (meta.title || '星夜礼物');
  const message = meta.message || (meta.from || meta.to ? meta.title : '');
  dom.giftNote.replaceChildren();
  const strong = document.createElement('strong');
  strong.textContent = header;
  dom.giftNote.append(strong);
  if (message) {
    const span = document.createElement('span');
    span.textContent = message;
    dom.giftNote.append(span);
  }
  dom.giftNote.classList.remove('is-hidden');
}

// The personalized dedication is drawn in the same script as Merry Christmas.
// During the silver opening each line follows the tree's growing progress so
// the words appear as the cones of light settle into place. When no gift meta
// has been written, the whole layer stays hidden and the scene is unchanged.
function renderGiftDedication() {
  if (!dom.giftDedication) return;
  const meta = state.giftMeta || {};
  const to = (meta.to || '').trim();
  const title = (meta.title || '').trim();
  const message = (meta.message || '').trim();
  const from = (meta.from || '').trim();
  const toName = to.replace(/^to[\s:：-]*/i, '').trim() || to;
  const fromName = from.replace(/^[—–-]+\s*/, '').trim() || from;
  const hasText = Boolean(to || title || message || from);
  dom.giftDedication.classList.toggle('is-hidden', !hasText);
  dom.giftDedication.classList.toggle('is-visible', hasText);
  dom.giftDedication.classList.toggle('is-long', message.length > 70);
  dom.giftDedication.classList.toggle('is-very-long', message.length > 140);
  dom.giftDedicationTo.textContent = to ? `To ${toName}` : '';
  dom.giftDedicationTitle.textContent = title;
  dom.giftDedicationMessage.textContent = message;
  dom.giftDedicationFrom.textContent = from ? `— ${fromName}` : '';
  dom.giftDedicationTo.classList.toggle('is-empty', !to);
  dom.giftDedicationTitle.classList.toggle('is-empty', !title);
  dom.giftDedicationMessage.classList.toggle('is-empty', !message);
  dom.giftDedicationFrom.classList.toggle('is-empty', !from);
  dom.giftDedication.setAttribute('aria-hidden', hasText ? 'false' : 'true');
  if (hasText) {
    updateGiftDedicationProgress(state.treeShowActive
      ? (stage?.getTreeGrowProgress?.() ?? 0)
      : 1);
  }
}

function updateGiftDedicationProgress(progress) {
  if (!dom.giftDedication || dom.giftDedication.classList.contains('is-hidden')) return;
  const grow = clamp(progress, 0, 1);
  const reveal = (element, alpha, lift = 14) => {
    const a = clamp(alpha, 0, 1);
    element.style.opacity = a.toFixed(3);
    element.style.transform = `translateY(${((1 - a) * lift).toFixed(2)}px)`;
  };
  reveal(dom.giftDedicationTo, (grow - 0.13) / 0.22, 12);
  reveal(dom.giftDedicationTitle, (grow - 0.24) / 0.26, 16);
  reveal(dom.giftDedicationMessage, (grow - 0.46) / 0.30, 16);
  reveal(dom.giftDedicationFrom, (grow - 0.74) / 0.22, 12);
}

function syncGiftForm() {
  const meta = state.giftMeta || {};
  dom.giftName.value = meta.title || '';
  dom.giftTo.value = meta.to || '';
  dom.giftFrom.value = meta.from || '';
  dom.giftMessage.value = meta.message || '';
  const count = state.photos.length;
  dom.giftSummary.textContent = count === 0
    ? '这棵树上暂时没有照片或视频，也可以直接送出只有圣诞树、音乐和祝福的礼物。'
    : `当前有 ${count} 段回忆：照片、视频原文件、位置和标题都会装进礼物文件。`;
  dom.giftExport.textContent = count > 0 ? `保存礼物文件 (${count} 段回忆)` : '保存礼物文件';
  dom.giftExportStatus.textContent = '';
  updateCloudUi();
}

function setGiftBusy(busy, message = null) {
  state.giftBusy = busy;
  dom.giftExport.disabled = busy;
  dom.giftImport.disabled = busy;
  if (message !== null) dom.giftExportStatus.textContent = message;
  updateCloudUi();
}

function openGiftModal() {
  if (state.entranceOpen) return;
  if (state.lightboxPhotoId) closeLightbox({ restoreFocus: false });
  if (state.manageOpen) closeManageModal({ restoreFocus: false });
  state.giftOpen = true;
  state.cloudMessage = '';
  syncGiftForm();
  dom.giftModal.classList.add('is-open');
  dom.giftModal.setAttribute('aria-hidden', 'false');
  setStageInteractionEnabled();
  resetGestureRotationBudget();
  window.requestAnimationFrame(() => {
    dom.giftClose.focus({ preventScroll: true });
  });
}

function closeGiftModal({ restoreFocus = true } = {}) {
  if (!state.giftOpen) return;
  if (state.giftBusy) return;
  state.giftOpen = false;
  dom.giftModal.classList.remove('is-open');
  dom.giftModal.setAttribute('aria-hidden', 'true');
  setStageInteractionEnabled();
  if (restoreFocus && dom.btnGift && document.contains(dom.btnGift)) {
    dom.btnGift.focus({ preventScroll: true });
  }
}

function giftFormMeta() {
  return {
    title: dom.giftName.value.trim().slice(0, 40),
    from: dom.giftFrom.value.trim().slice(0, 24),
    to: dom.giftTo.value.trim().slice(0, 24),
    message: dom.giftMessage.value.trim().slice(0, 180),
  };
}

/**
 * Every gift must carry its name, recipient, sender and blessing, because the
 * receiver's opening writes all four out in the Merry Christmas typeface.
 * Validate before either the offline file or the online link is created.
 */
function validateGiftMeta(meta, surface = 'export', { focus = true } = {}) {
  const checks = [
    [meta.title, '礼物名字', dom.giftName],
    [meta.to, '给谁（收礼物的人）', dom.giftTo],
    [meta.from, '你的名字（送礼物的人）', dom.giftFrom],
    [meta.message, '写一句祝福', dom.giftMessage],
  ];
  const missing = checks.filter(([value]) => !String(value || '').trim());
  if (missing.length === 0) {
    if (surface === 'cloud') {
      state.cloudMessage = '';
      updateCloudUi();
    } else {
      dom.giftExportStatus.textContent = '';
    }
    return true;
  }
  const message = `送礼前请先写好：${missing.map(([, label]) => label).join('、')}。`;
  if (surface === 'cloud') {
    state.cloudMessage = message;
    updateCloudUi();
  } else {
    dom.giftExportStatus.textContent = message;
  }
  showToast(message, 4200);
  if (focus && missing[0][2]) missing[0][2].focus({ preventScroll: false });
  return false;
}

async function exportGift() {
  if (state.giftBusy) return;
  const meta = state.giftOpen ? giftFormMeta() : (state.giftMeta || { title: '星夜礼物' });
  if (!validateGiftMeta(meta, 'export')) return;
  state.giftMeta = meta;
  writeStoredGiftMeta(meta);
  renderGiftNote();
  setGiftBusy(true, state.photos.length === 0 ? '正在把祝福装进礼物…' : '正在把照片、视频和祝福装进礼物…');
  try {
    const videoBytes = new Map();
    for (const photo of state.photos) {
      if (photo.kind !== 'video') continue;
      let blob = photo.videoBlob;
      if (!(blob instanceof Blob)) blob = await loadVideoBlob(photo.id);
      if (!(blob instanceof Blob)) {
        throw new Error(`视频「${photo.caption || '未命名'}」没有找到原文件`);
      }
      videoBytes.set(photo.id, {
        bytes: new Uint8Array(await blob.arrayBuffer()),
        type: blob.type || 'video/mp4',
      });
    }
    const archive = createGiftPackage({
      photos: state.photos,
      stationCount: state.stationCount,
      meta,
      videoBytes,
    });
    const filename = suggestedGiftFilename(meta);
    const blob = new Blob([archive], { type: 'application/zip' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.style.display = 'none';
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 60000);
    state.giftMeta = meta;
    writeStoredGiftMeta(meta);
    renderGiftNote();
    dom.giftExportStatus.textContent = state.photos.length === 0
      ? `已保存礼物文件（不含照片和视频，只有圣诞树、音乐和祝福）。把它发给${meta.to || '对方'}吧。`
      : `已保存礼物文件（${state.photos.length} 段回忆）。把它发给${meta.to || '对方'}吧。`;
    showToast(state.photos.length === 0 ? '礼物文件已保存 · 只有圣诞树和祝福' : `礼物文件已保存 · ${state.photos.length} 段回忆`, 4200);
  } catch (error) {
    const message = error?.message || '礼物打包失败';
    dom.giftExportStatus.textContent = message;
    showToast(message, 4600);
  } finally {
    setGiftBusy(false);
  }
}

function pickGiftFile() {
  if (state.giftBusy) return;
  dom.giftFileInput.value = '';
  dom.giftFileInput.click();
}

async function replaceTreeWithGift(gift) {
  const prepared = [];
  let failed = 0;
  for (const record of gift.photos) {
    if (prepared.length >= MAX_PHOTOS) {
      failed += 1;
      continue;
    }
    try {
      const image = await loadImage(record.src);
      const candidate = {
        ...record,
        image,
        sample: false,
        kind: record.kind === 'video' ? 'video' : 'photo',
        caption: cleanCaption(record.caption || '') || '我们的回忆',
      };
      if (candidate.kind === 'video' && record.videoBlob instanceof Blob) {
        candidate.videoBlob = record.videoBlob;
      }
      prepared.push(candidate);
    } catch {
      failed += 1;
    }
  }
  if (prepared.length === 0 && gift.photos.length > 0) {
    throw new Error('礼物里的图片都读不出来，当前这棵树没有改变');
  }

  state.treeReplacing = true;
  if (state.lightboxPhotoId) closeLightbox({ restoreFocus: false });
  if (state.manageOpen) closeManageModal({ restoreFocus: false });
  for (const old of state.photos) {
    if (old.videoUrl) {
      URL.revokeObjectURL(old.videoUrl);
      old.videoUrl = null;
    }
    if (!old.sample) await deletePhotoRecord(old.id).catch(() => {});
  }
  state.photos = [];
  state.selectedPhotoId = null;
  stage?.setSelectedPhoto(null);
  updateGestureSelectionUi();
  state.stationCount = Math.max(MIN_STATIONS, Math.min(10, Number.isInteger(gift.stationCount) ? gift.stationCount : MIN_STATIONS));

  const usedIds = new Set();
  for (const candidate of prepared) {
    if (!candidate.id || usedIds.has(candidate.id)) candidate.id = newId('gift');
    usedIds.add(candidate.id);
    const placed = placeLoadedPhoto(candidate, state.photos, state.stationCount);
    if (!placed) {
      failed += 1;
      continue;
    }
    state.photos.push(placed.photo);
    state.stationCount = placed.stationCount;
    if (!await persistPhoto(placed.photo)) state.persistFailed = true;
  }

  state.giftMeta = gift.meta
    && (gift.meta.title || gift.meta.from || gift.meta.to || gift.meta.message)
    ? { ...gift.meta }
    : null;
  writeStoredGiftMeta(state.giftMeta);
  refreshPhotos({ focusStation: 0, animated: false });
  state.treeReplacing = false;
  return { added: state.photos.length, failed };
}

async function handleGiftFileInput() {
  const file = dom.giftFileInput.files?.[0];
  if (!file || state.giftBusy) return;
  setGiftBusy(true, '正在读取礼物文件…');
  try {
    if (file.size > MAX_GIFT_FILE_BYTES) throw new Error('礼物文件太大，无法在这台设备上打开');
    const bytes = new Uint8Array(await file.arrayBuffer());
    const gift = parseGiftPackage(bytes);
    if (state.photos.length > 0) {
      const proceed = window.confirm(
        `收下这份礼物会替换树上现有的 ${state.photos.length} 段回忆。\n\n如果现有的树也要留着，请先取消并保存一份自己的礼物文件。\n\n继续收下吗？`,
      );
      if (!proceed) {
        dom.giftExportStatus.textContent = '已取消，当前这棵树没有改变。';
        return;
      }
    }
    clearCloudState({ updateUrl: true });
    dom.giftExportStatus.textContent = gift.photos.length
      ? `正在把 ${gift.photos.length} 段回忆挂上树…`
      : '正在打开这份只有圣诞树和祝福的礼物…';
    const result = await replaceTreeWithGift(gift);
    setGiftBusy(false);
    closeGiftModal({ restoreFocus: false });
    const note = gift.meta.message || gift.meta.title;
    showToast(
      result.failed > 0
        ? `礼物收下了，但有 ${result.failed} 段回忆没能读取`
        : (note ? `收到礼物：${note}` : '礼物收下了，星星都挂好了'),
      5200,
    );
  } catch (error) {
    const message = error?.message || '礼物文件打不开';
    dom.giftExportStatus.textContent = message;
    setGiftBusy(false);
    showToast(message, 4600);
  } finally {
    state.giftBusy = false;
    dom.giftExport.disabled = false;
    dom.giftImport.disabled = false;
    dom.giftFileInput.value = '';
  }
}

// ---------------------------------------------------------------------------
// Snapshot gift links (media on YukisBox; compressed manifest in #t=...)
// ---------------------------------------------------------------------------

function applyCloudUrl(code) {
  try {
    const url = new URL(window.location.href);
    url.searchParams.delete('tree');
    url.hash = code ? `t=${code}` : '';
    window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
  } catch {
    // A file:// page can reject history changes; the link stays copyable in the modal.
  }
}

function clearCloudState({ updateUrl = false } = {}) {
  state.cloud = null;
  state.cloudPending = false;
  state.cloudMessage = '';
  if (updateUrl) applyCloudUrl('');
  updateCloudUi();
}

function updateCloudUi() {
  if (!dom.giftCloudCreate) return;
  const hasLink = Boolean(state.cloud && state.cloud.code);
  dom.giftCloudResult.classList.toggle('is-hidden', !hasLink);
  dom.giftCloudNew.classList.add('is-hidden');
  dom.giftCloudCreate.textContent = hasLink ? '重新生成并复制礼物链接' : '生成并复制礼物链接';
  const busy = Boolean(state.giftBusy || state.cloudBusy);
  dom.giftCloudCreate.disabled = busy;
  dom.giftCloudNew.disabled = true;
  dom.giftCopy.disabled = !hasLink || busy;
  if (hasLink) dom.giftLink.value = linkGiftUrl(state.cloud.code);
  if (state.cloudBusy) {
    dom.giftCloudStatus.textContent = state.cloudMessage || '正在把照片和视频上传到礼物链接…';
  } else if (state.cloudMessage) {
    dom.giftCloudStatus.textContent = state.cloudMessage;
  } else if (hasLink) {
    dom.giftCloudStatus.textContent = '这是一条礼物快照链接：对方打开即可观看；对方添加照片或视频后，可以再生成一条新链接发回来。';
  } else {
    dom.giftCloudStatus.textContent = '';
  }
}

async function copyCloudLink() {
  if (!state.cloud || !state.cloud.code) return false;
  const link = linkGiftUrl(state.cloud.code);
  let copied = false;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await Promise.race([
        navigator.clipboard.writeText(link),
        new Promise((_, reject) => window.setTimeout(() => reject(new Error('clipboard timeout')), 1200)),
      ]);
      copied = true;
    }
  } catch {
    copied = false;
  }
  if (!copied) {
    try {
      dom.giftLink.focus({ preventScroll: true });
      dom.giftLink.select();
      copied = document.execCommand('copy');
    } catch {
      copied = false;
    }
  }
  return copied;
}

async function getVideoBlobForCloud(photo) {
  if (photo.videoBlob instanceof Blob) return photo.videoBlob;
  const blob = await loadVideoBlob(photo.id);
  if (blob instanceof Blob) photo.videoBlob = blob;
  return blob instanceof Blob ? blob : null;
}

function queueCloudSync() {
  if (!state.cloud || !state.cloud.code) return;
  state.cloudMessage = '这棵树有新改动。再点「重新生成并复制礼物链接」，对方才能打开看到更新后的树。';
  if (state.giftOpen) updateCloudUi();
}

async function handleCloudCreate() {
  if (state.giftBusy || state.cloudBusy) return;
  const meta = state.giftOpen ? giftFormMeta() : (state.giftMeta || { title: '星夜礼物' });
  if (!validateGiftMeta(meta, 'cloud')) return;
  state.giftMeta = meta;
  writeStoredGiftMeta(meta);
  renderGiftNote();
  setGiftBusy(true);
  state.cloudBusy = true;
  state.cloudMessage = '正在准备礼物链接…';
  updateCloudUi();
  try {
    let totalBytes = 0;
    for (const photo of state.photos) {
      const videoBlob = photo.kind === 'video' ? await getVideoBlobForCloud(photo) : null;
      if (photo.kind === 'video' && !videoBlob) {
        throw new Error(`视频「${photo.caption || '未命名'}」没有找到原文件`);
      }
      totalBytes += estimateLinkBytes(photo.src, videoBlob);
    }
    if (totalBytes > MAX_LINK_MEDIA_BYTES) {
      const limitMb = Math.round(MAX_LINK_MEDIA_BYTES / 1024 / 1024);
      throw new Error(`一条礼物链接最多装 ${limitMb} MB 的照片和视频（这棵树约 ${(totalBytes / 1024 / 1024).toFixed(1)} MB）。更大的视频请用「保存礼物文件」。`);
    }

    for (let index = 0; index < state.photos.length; index += 1) {
      const photo = state.photos[index];
      const ready = photo.linkMedia && photo.linkMedia.coverUrl
        && (photo.kind !== 'video' || photo.linkMedia.videoUrl);
      if (ready) continue;
      state.cloudMessage = `正在上传 ${index + 1} / ${state.photos.length} 段回忆…`;
      updateCloudUi();
      const videoBlob = photo.kind === 'video' ? await getVideoBlobForCloud(photo) : null;
      photo.linkMedia = await uploadLinkMedia({
        src: photo.src,
        kind: photo.kind,
        videoBlob,
        id: `${photo.id || 'memory'}-${index}`,
        onProgress: (part) => {
          state.cloudMessage = `正在上传 ${index + 1} / ${state.photos.length} 段回忆 · ${part === 'video' ? '视频原文件' : '封面'}…`;
          updateCloudUi();
        },
      });
    }

    const manifest = buildLinkManifest({
      photos: state.photos.map((photo) => ({ ...photo, linkMedia: photo.linkMedia })),
      stationCount: state.stationCount,
      meta,
    });
    const code = encodeLinkCode(manifest);
    state.cloud = { code };
    applyCloudUrl(code);
    state.cloudMessage = '正在生成并复制链接…';
    updateCloudUi();
    const copied = await copyCloudLink();
    const copyLead = copied ? '礼物链接已复制。' : '请点上面的输入框或「复制链接」手动复制。';
    state.cloudMessage = state.photos.length === 0
      ? `${copyLead}这份礼物不含照片和视频：对方打开后会看到会播放音乐的圣诞树和你的祝福，也可以继续添加自己的照片或视频。`
      : `${copyLead}对方打开就能看到这棵树；对方可以继续添加照片或视频，再重新生成一条新链接发回来。链接里的媒体由第三方匿名文件托管保存，请只发给信任的人。`;
    showToast(state.photos.length === 0
      ? (copied ? '在线礼物链接已复制 · 不含照片视频' : '在线礼物链接已生成 · 不含照片视频')
      : (copied ? '在线礼物链接已复制' : '在线礼物链接已生成'), 4200);
  } catch (error) {
    state.cloudMessage = error?.message || '生成礼物链接失败';
    showToast(state.cloudMessage, 5400);
  } finally {
    state.cloudBusy = false;
    setGiftBusy(false);
    updateCloudUi();
  }
}

async function hydrateCloudFromUrl({ fromBootLink = false } = {}) {
  const code = readLinkCodeFromHash();
  if (!code) return false;
  showToast('正在打开礼物链接…', 10000);
  try {
    const gift = await fetchLinkGift(code);
    if (state.photos.length > 0) {
      const proceed = window.confirm(
        `打开这条礼物链接会替换当前浏览器里的 ${state.photos.length} 段回忆。\n\n如果原来的树也要留着，请先取消并保存一份自己的礼物文件。\n\n继续打开吗？`,
      );
      if (!proceed) {
        state.cloudMessage = '已取消，当前这棵树没有改变。';
        updateCloudUi();
        return false;
      }
    }
    clearCloudState({ updateUrl: false });
    await replaceTreeWithGift(gift);
    state.cloud = { code };
    applyCloudUrl(code);
    state.cloudMessage = '礼物链接已打开。想继续添加就点「添加回忆」；加完后点礼物图标，再「重新生成并复制礼物链接」发出去。';
    updateCloudUi();
    let sharedShow = false;
    if (fromBootLink) {
      if (state.initialExperienceStarted) {
        sharedShow = startSharedGiftShow();
      } else {
        // Keep the gift fully loaded but wait behind the music gate: the
        // personalized opening must begin with Jingle Bells, never before it.
        state.pendingSharedGiftShow = true;
        updateMusicGateCopy();
        sharedShow = true;
      }
    }
    if (!sharedShow) {
      if (state.entranceOpen) dismissEntrance();
      showToast('礼物链接已打开，可以继续添加照片或视频', 4400);
    }
    return true;
  } catch (error) {
    if (fromBootLink) state.bootLinkFailed = true;
    state.cloudMessage = error?.message || '这份礼物链接打不开';
    updateCloudUi();
    if (fromBootLink) updateMusicGateCopy();
    showToast(`礼物链接打不开：${state.cloudMessage}`, 5600);
    return false;
  }
}

function deleteSelectedPhotos() {
  const ids = new Set(state.manageSelection);
  if (ids.size === 0) return;
  if (state.lightboxPhotoId) closeLightbox({ restoreFocus: false });
  for (const id of ids) {
    const photo = findPhoto(id);
    if (!photo) continue;
    if (!photo.sample) deletePhotoRecord(id).catch(() => {});
    if (photo.videoUrl) {
      URL.revokeObjectURL(photo.videoUrl);
      photo.videoUrl = null;
    }
  }
  state.photos = state.photos.filter((photo) => !ids.has(photo.id));
  state.stationCount = trimTrailingEmptyStations(state.photos, state.stationCount);
  if (state.photos.length === 0) {
    clearGiftMeta();
    clearCloudState({ updateUrl: true });
  } else {
    queueCloudSync();
  }
  state.manageSelection.clear();
  if (state.selectedPhotoId && ids.has(state.selectedPhotoId)) {
    state.selectedPhotoId = null;
    stage.setSelectedPhoto(null);
    updateGestureSelectionUi();
  }

  let focusStation = clamp(state.activeStation, 0, state.stationCount - 1);
  const counts = countByStation(state.photos, state.stationCount);
  if (counts[focusStation] === 0) {
    const nextPopulated = findPopulatedStation(state.photos, state.stationCount, focusStation);
    focusStation = nextPopulated >= 0 ? nextPopulated : 0;
  }
  refreshPhotos({ focusStation, animated: true });
  closeManageModal({ restoreFocus: true });
  showToast(`已取下 ${ids.size} 段回忆`);
}

// ---------------------------------------------------------------------------
// Entrance
// ---------------------------------------------------------------------------

function showEntranceError(message) {
  dom.entranceError.textContent = message;
  dom.entranceError.classList.remove('is-hidden');
}

function hideEntranceError() {
  dom.entranceError.classList.add('is-hidden');
  dom.entranceError.textContent = '';
}

function setEntranceBusy(busy) {
  const buttonLabel = dom.enterCamera.querySelector('span');
  dom.enterCamera.disabled = busy;
  dom.enterBrowse.disabled = busy;
  dom.enterCamera.classList.toggle('is-busy', busy);
  dom.enterCamera.setAttribute('aria-busy', busy ? 'true' : 'false');
  if (buttonLabel) buttonLabel.textContent = busy ? '正在打开摄像头…' : '开启手势 · 进入星海';
}

function dismissEntrance() {
  if (!state.entranceOpen) return;
  if (state.treeShowActive) {
    state.autoEnterAfterTreeShow = false;
    finishTreeShowUi();
  }
  state.entranceOpen = false;
  dom.entrance.classList.add('is-closed');
  dom.entrance.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('entrance-open');
  document.body.classList.add('ui-reveal');
  window.setTimeout(() => {
    dom.entrance.hidden = true;
  }, 900);
  setStageInteractionEnabled();
  startHintTimer();
  startMusicIfEnabled().catch(() => {});
}

/**
 * End the particle-tree opening (naturally or via the skip button). The 3D
 * tree jumps to its complete steady state; the welcome overlay fades back in
 * so the normal upload / gesture / gift entry points stay unchanged.
 */
function finishTreeShowUi() {
  const wasActive = state.treeShowActive;
  state.treeShowActive = false;
  stage?.finishTreeShow();
  document.body.classList.remove('tree-show-active');
  dom.skipTreeShow?.setAttribute('aria-hidden', 'true');
  dom.skipTreeShow?.blur?.();
  dom.merryChristmas?.classList.add('is-visible');
  updateGiftDedicationProgress(1);
  if (wasActive) dom.entrance?.setAttribute('aria-hidden', 'false');
  if (state.autoEnterAfterTreeShow) {
    state.autoEnterAfterTreeShow = false;
    if (state.entranceOpen) dismissEntrance();
  }
}

/**
 * A gift opened from a shared link at boot should play the full personalized
 * opening: restart the silver particle show with the received photos and
 * gift metadata already in place, then enter the tree automatically when it
 * ends (or is skipped). This is what the sender sees as their intended gift.
 */
function startSharedGiftShow() {
  if (!stage || !state.entranceOpen) return false;
  if (state.treeTheme !== 'silver') {
    state.treeTheme = 'silver';
    stage.setTreeTheme('silver');
    saveTreeThemePreference();
    updateThemeUi();
  }
  state.autoEnterAfterTreeShow = true;
  state.treeShowActive = true;
  dom.entrance.hidden = false;
  dom.entrance.classList.remove('is-closed');
  dom.entrance.setAttribute('aria-hidden', 'false');
  document.body.classList.add('entrance-open', 'tree-show-active');
  dom.merryChristmas.classList.remove('is-visible');
  dom.toast?.classList.remove('is-visible');
  window.clearTimeout(toastTimer);
  stage.startTreeShow();
  renderGiftDedication();
  dom.skipTreeShow.setAttribute('aria-hidden', 'false');
  if (dom.boot) {
    dom.boot.classList.add('is-done');
    dom.boot.hidden = true;
  }
  return true;
}

function hideBootOverlayNow() {
  if (!dom.boot) return;
  dom.boot.classList.add('is-done');
  dom.boot.hidden = true;
}

function updateMusicGateCopy() {
  if (!dom.musicGateTitle) return;
  if (state.bootGiftLink) {
    const to = (state.giftMeta?.to || '').trim();
    const title = (state.giftMeta?.title || '').trim();
    dom.musicGateTitle.textContent = to ? `给${to}的星夜礼物` : '有人送你一棵星夜圣诞树';
    if (state.bootLinkFailed) {
      dom.musicGateText.textContent = '这份礼物链接暂时没能打开；点一下仍可以开启音乐、看普通的星夜开场。';
    } else if (state.linkHydrating) {
      dom.musicGateText.textContent = '正在准备礼物…点一下开启音乐，专属开场马上开始。';
    } else {
      dom.musicGateText.textContent = `${title ? `「${title}」` : '专属礼物'}已经准备好——轻触开启 Jingle Bells，看它慢慢亮起来。`;
    }
    dom.musicGateStart.textContent = state.linkHydrating
      ? '♪ 开启音乐 · 正在准备礼物…'
      : (state.bootLinkFailed ? '♪ 开启音乐 · 开始看树' : '♪ 开启音乐 · 打开礼物');
  } else {
    dom.musicGateTitle.textContent = '轻触，开启音乐与星夜';
    dom.musicGateText.textContent = '浏览器需要先轻触一下，才能让 Jingle Bells 在树亮起时响起。';
    dom.musicGateStart.textContent = '♪ 开启音乐 · 开始看树';
  }
}

function showMusicGate() {
  state.audioGateOpen = true;
  state.gateBusy = false;
  document.body.classList.add('audio-gate-open');
  hideBootOverlayNow();
  dom.musicGate?.classList.remove('is-hidden');
  dom.musicGate?.setAttribute('aria-hidden', 'false');
  dom.skipTreeShow?.setAttribute('aria-hidden', 'true');
  if (dom.musicGateStatus) {
    dom.musicGateStatus.textContent = '';
    dom.musicGateStatus.classList.remove('is-error');
  }
  if (dom.musicGateStart) {
    dom.musicGateStart.disabled = false;
    dom.musicGateStart.classList.remove('is-busy');
  }
  updateMusicGateCopy();
  window.requestAnimationFrame(() => {
    if (state.audioGateOpen) dom.musicGateStart?.focus({ preventScroll: true });
  });
}

function hideMusicGate() {
  state.audioGateOpen = false;
  document.body.classList.remove('audio-gate-open');
  dom.musicGate?.classList.add('is-hidden');
  dom.musicGate?.setAttribute('aria-hidden', 'true');
  if (dom.musicGateStatus) {
    dom.musicGateStatus.textContent = '';
    dom.musicGateStatus.classList.remove('is-error');
  }
}

function startInitialExperience() {
  if (state.initialExperienceStarted) return false;
  state.initialExperienceStarted = true;
  hideMusicGate();
  hideBootOverlayNow();
  if (state.pendingSharedGiftShow) {
    state.pendingSharedGiftShow = false;
    if (startSharedGiftShow()) return true;
  }
  if (state.treeTheme === 'silver' && !prefersReducedMotion()) {
    state.treeShowActive = true;
    dom.entrance.hidden = false;
    dom.entrance.classList.remove('is-closed');
    dom.entrance.setAttribute('aria-hidden', 'false');
    document.body.classList.add('entrance-open', 'tree-show-active');
    dom.merryChristmas.classList.remove('is-visible');
    stage.startTreeShow();
    renderGiftDedication();
    dom.skipTreeShow.setAttribute('aria-hidden', 'false');
  } else {
    if (state.treeTheme === 'silver') stage.finishTreeShow();
    else stage.setTreeShowActive(false);
    state.treeShowActive = false;
    document.body.classList.remove('tree-show-active');
    dom.merryChristmas.classList.add('is-visible');
    updateGiftDedicationProgress(1);
  }
  updateThemeUi();
  return true;
}

async function handleMusicGateStart() {
  if (state.gateBusy) return;
  if (!state.musicEnabled) {
    startInitialExperience();
    return;
  }
  state.gateBusy = true;
  dom.musicGateStart.disabled = true;
  dom.musicGateStart.classList.add('is-busy');
  dom.musicGateStatus.classList.remove('is-error');
  dom.musicGateStatus.textContent = '正在开启音乐…';
  const started = await startMusicIfEnabled({ force: true }).catch(() => false);
  if (!started) {
    state.gateBusy = false;
    dom.musicGateStart.disabled = false;
    dom.musicGateStart.classList.remove('is-busy');
    dom.musicGateStatus.classList.add('is-error');
    dom.musicGateStatus.textContent = '音乐暂时没有开始，请再轻触一次。';
    return;
  }
  if (state.bootLinkPromise) {
    dom.musicGateStatus.textContent = '音乐已开启，正在准备专属礼物…';
    await state.bootLinkPromise.catch(() => {});
  }
  state.gateBusy = false;
  dom.musicGateStart.disabled = false;
  dom.musicGateStart.classList.remove('is-busy');
  startInitialExperience();
}

async function handleMusicGateSkip() {
  if (state.gateBusy) return;
  state.gateBusy = true;
  state.musicEnabled = false;
  saveMusicPreference();
  updateMusicUi();
  if (state.bootLinkPromise) {
    dom.musicGateStatus.textContent = '正在准备礼物…';
    await state.bootLinkPromise.catch(() => {});
  }
  state.gateBusy = false;
  startInitialExperience();
}

async function bootExperience() {
  if (state.musicEnabled) {
    const started = await startMusicIfEnabled().catch(() => false);
    if (!started && state.musicEnabled) {
      showMusicGate();
      return;
    }
  }
  if (state.bootLinkPromise) await state.bootLinkPromise.catch(() => {});
  startInitialExperience();
}

function isCameraBusy() {
  return state.cameraPhase === 'requesting' || state.cameraPhase === 'loading';
}

async function startCameraFromEntrance() {
  state.lastCameraStart = 'entrance';
  if (state.cameraPhase === 'active') {
    dismissEntrance();
    return;
  }
  if (isCameraBusy() || !camera) return;
  hideEntranceError();
  setEntranceBusy(true);
  try {
    await camera.start();
  } catch (error) {
    if (state.entranceOpen) showEntranceError(describeCameraError(error));
    setEntranceBusy(false);
  }
}

async function startCameraFromPanel() {
  state.lastCameraStart = 'panel';
  if (isCameraBusy() || state.cameraPhase === 'active' || !camera) return;
  try {
    await camera.start();
  } catch (error) {
    // The controller reports the error through onPhase; make sure the panel
    // shows it even if the phase callback was missed.
    if (state.cameraPhase !== 'error') handleCameraPhase('error', error);
  }
}

const CAMERA_ON_PHASES = new Set(['requesting', 'loading', 'active']);

function isCameraEnabledOrStarting(phase = state.cameraPhase) {
  return CAMERA_ON_PHASES.has(phase);
}

function updateCameraToggleUi(phase = state.cameraPhase) {
  if (!dom.btnCamera) return;
  const on = isCameraEnabledOrStarting(phase);
  const busy = phase === 'requesting' || phase === 'loading';
  dom.btnCamera.classList.toggle('is-on', on);
  dom.btnCamera.classList.toggle('is-off', !on);
  dom.btnCamera.setAttribute('aria-pressed', String(on));
  dom.btnCamera.setAttribute('aria-label', on
    ? (busy ? '摄像头正在打开，点击可取消' : '摄像头：开')
    : '摄像头：关');
  dom.btnCamera.title = on
    ? (busy ? '取消打开摄像头' : '关闭摄像头')
    : '开启摄像头';
}

const CAMERA_PREVIEW_PREF_KEY = 'starry-night-camera-preview-v1';

function readCameraPreviewHidden() {
  try {
    return window.localStorage.getItem(CAMERA_PREVIEW_PREF_KEY) !== 'shown';
  } catch {
    return true;
  }
}

function saveCameraPreviewHidden() {
  try {
    window.localStorage.setItem(CAMERA_PREVIEW_PREF_KEY, state.cameraPreviewHidden ? 'hidden' : 'shown');
  } catch {
    // Private mode may reject localStorage; the preview switch still works for this visit.
  }
}

function updateCameraPreviewUi() {
  const hidden = Boolean(state.cameraPreviewHidden);
  dom.cameraPanel?.classList.toggle('is-preview-hidden', hidden);
  const canRestore = state.cameraPhase === 'active' && hidden;
  dom.showCameraPreview?.classList.toggle('is-visible', canRestore);
  dom.showCameraPreview?.setAttribute('aria-hidden', String(!canRestore));
}

function hideCameraPreview() {
  if (state.cameraPhase !== 'active') return;
  state.cameraPreviewHidden = true;
  saveCameraPreviewHidden();
  updateCameraPreviewUi();
  showToast('画面预览已关闭 · 手势识别仍在继续', 2600);
}

function showCameraPreview() {
  if (state.cameraPhase !== 'active') return;
  state.cameraPreviewHidden = false;
  saveCameraPreviewHidden();
  updateCameraPreviewUi();
  showToast('已显示摄像头画面 · 手势继续识别', 2400);
}

function stopCameraFromUi() {
  if (!camera) return;
  const wasOpening = isCameraBusy();
  camera.stop();
  showToast(wasOpening ? '已取消打开摄像头' : '摄像头已关闭，手势也一起停止', 2400);
}

function toggleCameraFromUi() {
  if (state.entranceOpen) return;
  if (isCameraEnabledOrStarting()) {
    stopCameraFromUi();
    return;
  }
  startCameraFromPanel();
}

// ---------------------------------------------------------------------------
// Camera UI
// ---------------------------------------------------------------------------

const CAMERA_PANEL_VIEWS = {
  idle: dom.cameraIdle,
  loading: dom.cameraLoading,
  live: dom.cameraLive,
  error: dom.cameraError,
};

function showCameraPanel(view, loading = {}) {
  dom.cameraPanel.dataset.state = view;
  for (const [name, element] of Object.entries(CAMERA_PANEL_VIEWS)) {
    element.classList.toggle('is-hidden', name !== view);
  }
  if (view === 'loading') {
    if (loading.title) dom.cameraLoadingTitle.textContent = loading.title;
    if (loading.text) dom.cameraLoadingText.textContent = loading.text;
  }
}

function setSelectedPhoto(photoId) {
  const next = photoId && findPhoto(photoId) ? photoId : null;
  if (state.selectedPhotoId !== next) {
    state.selectedPhotoId = next;
    if (stage) stage.setSelectedPhoto(next);
  }
  updateGestureSelectionUi();
}

function updateGestureSelectionUi() {
  const show = state.cameraPhase === 'active'
    && !state.entranceOpen
    && !state.lightboxPhotoId;
  if (!show) {
    dom.gestureSelection.classList.add('is-hidden');
    return;
  }

  dom.gestureSelection.classList.remove('is-hidden');
  const photo = state.selectedPhotoId ? findPhoto(state.selectedPhotoId) : null;

  const emptyTree = state.photos.length === 0;
  if (photo) {
    dom.gestureThumb.hidden = false;
    if (dom.gestureThumb.getAttribute('src') !== photo.src) dom.gestureThumb.src = photo.src;
    dom.gestureThumb.alt = '';
    const mediaLabel = photo.kind === 'video' ? '视频 · ' : '';
    const label = `已标记 · ${mediaLabel}${photo.caption || '我们的回忆'}`;
    if (dom.gestureSelectionLabel.textContent !== label) dom.gestureSelectionLabel.textContent = label;
    const hint = photo.kind === 'video' ? '比个 OK 播放这段视频' : '比个 OK 打开这张照片';
    if (dom.gestureSelectionHint.textContent !== hint) {
      dom.gestureSelectionHint.textContent = hint;
    }
  } else {
    dom.gestureThumb.hidden = true;
    if (dom.gestureSelectionLabel.textContent !== '手势后台运行中') {
      dom.gestureSelectionLabel.textContent = '手势后台运行中';
    }
    const emptyHint = '先点右上角「添加回忆」，再用手势打开';
    const hint = emptyTree ? emptyHint : '把想看的回忆星移到画面中央';
    if (dom.gestureSelectionHint.textContent !== hint) {
      dom.gestureSelectionHint.textContent = hint;
    }
  }
}

/**
 * While the camera watches silently, keep a mark on the photo star nearest the
 * middle of the picture. That mark is what an OK sign opens.
 */
function updateGestureSelection() {
  if (!stage) return;
  const show = state.cameraPhase === 'active'
    && !state.entranceOpen
    && !state.lightboxPhotoId;
  if (!show) {
    if (state.selectedPhotoId !== null) {
      state.selectedPhotoId = null;
      stage.setSelectedPhoto(null);
    }
    updateGestureSelectionUi();
    return;
  }

  const nextId = stage.pickCenteredPhoto({ currentId: state.selectedPhotoId });
  if (nextId !== state.selectedPhotoId) {
    state.selectedPhotoId = nextId;
    stage.setSelectedPhoto(nextId);
  }
  updateGestureSelectionUi();
}

function setGestureBackground(active) {
  const on = Boolean(active);
  dom.cameraPanel.classList.toggle('is-background', on);
  dom.cameraPanel.setAttribute('aria-hidden', 'false');
  dom.cameraPanel.setAttribute('aria-label', on ? '摄像头预览，手势在后台识别' : '摄像头手势控制');
  document.body.classList.toggle('gesture-background', on);
  if (!on) {
    if (state.selectedPhotoId !== null) {
      state.selectedPhotoId = null;
      if (stage) stage.setSelectedPhoto(null);
    }
    updateGestureSelectionUi();
  }
}

function openMarkedPhotoFromGesture() {
  if (state.cameraPhase !== 'active' || state.entranceOpen || state.lightboxPhotoId) return;
  const photo = findPhoto(state.selectedPhotoId);
  if (!photo) {
    showToast(state.photos.length === 0
      ? '先点右上角「添加回忆」，把第一颗回忆星挂上去'
      : '先把想看的回忆星移到画面中央，再比 OK');
    return;
  }
  openLightbox(photo.id, { fromGesture: true });
}

function setGestureStatus(gesture) {
  let mode = 'idle';
  let label = '伸出手掌，开始互动';
  if (gesture.hasHand) {
    if (gesture.mode === 'ok') {
      mode = 'ok';
      label = 'OK · 正在打开标记的回忆';
    } else if (gesture.mode === 'zoom-in') {
      mode = 'zoom-in';
      label = '一根手指 · 正在放大';
    } else if (gesture.mode === 'zoom-out') {
      mode = 'zoom-out';
      label = '握拳 · 正在缩小';
    } else if (gesture.mode === 'navigate') {
      mode = 'navigate';
      label = state.lightboxPhotoId
        ? '观看中 · 同时移动照片'
        : '斜着移动 · 同时转动和上下移动';
    } else if (gesture.mode === 'rotate') {
      mode = 'rotate';
      label = state.lightboxPhotoId
        ? (gesture.twoFinger ? '观看中 · 双指左右挥动退出' : '观看中 · 左右移动照片')
        : '左右移动 · 转动星夜';
    } else if (gesture.mode === 'pan') {
      mode = 'pan';
      label = state.lightboxPhotoId
        ? '观看中 · 上下移动照片'
        : '上下移动 · 移动画面';
    } else if (gesture.pointerActive) {
      label = state.lightboxPhotoId
        ? '观看中 · 一根放大 / 握拳缩小 · 双指左右挥动退出'
        : '左右移动转动 · 上下移动画面';
    } else {
      label = '左右移动转动 · 握拳缩小';
    }
  } else if (gesture.hadHand) {
    label = '把手放回画面里';
  }
  dom.cameraLive.dataset.gesture = mode;
  if (label !== state.gestureLabel) {
    state.gestureLabel = label;
    dom.camStatus.textContent = label;
  }
}

function handleCameraPhase(phase, error) {
  state.cameraPhase = phase;
  updateCameraToggleUi(phase);
  updateCameraPreviewUi();
  if (phase === 'requesting') {
    setGestureBackground(false);
    showCameraPanel('loading', {
      title: '正在唤醒摄像头…',
      text: '请在浏览器弹窗中允许使用摄像头',
    });
    if (state.entranceOpen) {
      hideEntranceError();
      setEntranceBusy(true);
    }
    return;
  }
  if (phase === 'loading') {
    setGestureBackground(false);
    showCameraPanel('loading', {
      title: '正在准备手势识别…',
      text: '第一次打开会下载约 18 MB 的手势模型并预热，之后会使用浏览器缓存；显卡不兼容时会自动切换兼容模式',
    });
    if (state.entranceOpen) setEntranceBusy(true);
    return;
  }
  if (phase === 'active') {
    state.cameraError = null;
    showCameraPanel('live');
    setGestureBackground(true);
    setEntranceBusy(false);
    setGestureStatus({ hasHand: false, hadHand: false, mode: 'idle' });
    if (state.entranceOpen) {
      hideEntranceError();
      dismissEntrance();
    }
    if (camera && !camera.workerReady) {
      showToast('摄像头已打开 · 手势模型还在后台加载，先用触摸或鼠标也可以', 5200);
    } else {
      showToast(state.photos.length === 0
        ? '手势已在后台运行 · 先点右上角「添加回忆」'
        : '手势已在后台运行 · 把想看的回忆星移到中央，比个 OK 打开');
    }
    return;
  }
  if (phase === 'error') {
    const message = describeCameraError(error);
    state.cameraError = message;
    dom.cameraErrorText.textContent = message;
    setGestureBackground(false);
    showCameraPanel('error');
    setEntranceBusy(false);
    if (state.entranceOpen) showEntranceError(message);
    else showToast(message, 4600);
    return;
  }
  if (phase === 'stopped') {
    setGestureBackground(false);
    showCameraPanel('idle');
    setEntranceBusy(false);
    setGestureStatus({ hasHand: false, hadHand: false, mode: 'idle' });
  }
}

function resetGestureRotationBudget() {
  state.gestureRotationAccum = 0;
  state.gestureRotationSign = 0;
}

function handleGestureFrame(gesture) {
  if (state.manageOpen || state.giftOpen || state.themeOpen) {
    resetGestureRotationBudget();
    setGestureStatus(gesture);
    return;
  }
  // While the viewer is open the tree stays still. One/two fingers zoom the
  // displayed photo; once enlarged, horizontal / vertical movement pans it.
  // Waving two raised fingers closes the viewer at any zoom level. Two-finger
  // sideways movement is reserved for that exit (and zooming), not panning.
  if (state.lightboxPhotoId) {
    const zoomed = state.lightboxZoom > 1.0001;
    if (gesture.hasHand && gesture.waveTriggered) {
      state.gestureCooldownUntil = performance.now() + VIEWER_EXIT_COOLDOWN_MS;
      closeLightbox();
    } else if (gesture.hasHand && (gesture.mode === 'zoom-in' || gesture.mode === 'zoom-out')) {
      zoomLightboxBy(gesture.zoom);
    } else if (gesture.hasHand && zoomed) {
      // Both axes may move in the same frame. Two-finger sideways motion stays
      // reserved for the wave-exit gesture, while vertical pan is always safe.
      if (!gesture.twoFinger && gesture.rotate !== 0) {
        panLightboxByNormalized(
          -gesture.rotate / DEFAULT_GESTURE_OPTIONS.rotateSensitivity,
          0,
        );
      }
      if (gesture.pan !== 0) {
        panLightboxByNormalized(0, gesture.pan);
      }
    }
    resetGestureRotationBudget();
    setGestureStatus(gesture);
    return;
  }

  if ((!gesture.hasHand || gesture.resetting || gesture.paused)
    || performance.now() < state.gestureCooldownUntil) {
    resetGestureRotationBudget();
  }
  if (!gesture.hasHand || performance.now() < state.gestureCooldownUntil) {
    setGestureStatus(gesture);
    return;
  }

  if (!state.entranceOpen && gesture.hasHand) {
    if (gesture.okTriggered) {
      resetGestureRotationBudget();
      openMarkedPhotoFromGesture();
    } else {
      // Continuous two-axis navigation. A diagonal or an L-shaped hand move can
      // turn the tree and move the camera vertically in the same frame; there
      // is no axis latch to release before the next direction takes effect.
      const rotating = gesture.rotate !== 0;
      const panning = gesture.pan !== 0;
      if (rotating) {
        resetGestureRotationBudget();
        stage.rotateBy(gesture.rotate);
      }
      if (panning) {
        resetGestureRotationBudget();
        stage.panByNormalized(gesture.pan, 1);
      }
      if (!rotating && !panning && gesture.zoom !== 1
        && (gesture.mode === 'zoom-in' || gesture.mode === 'zoom-out')) {
        stage.zoomBy(gesture.zoom);
      }
    }
  } else if (!gesture.hasHand || state.entranceOpen) {
    resetGestureRotationBudget();
  }
  setGestureStatus(gesture);
}

// ---------------------------------------------------------------------------
// Photo data & rendering
// ---------------------------------------------------------------------------

async function loadInitialPhotos() {
  // New visitors enter an empty starry tree. Stars only appear after they add
  // their own photos or videos; nothing is pre-hung as a bundled sample.
  state.photos = [];
  state.stationCount = MIN_STATIONS;

  const stored = await loadSavedPhotos();
  for (const record of stored) {
    if (state.photos.length >= MAX_PHOTOS) break;
    if (!record || !record.src || state.photos.some((photo) => photo.id === record.id)) continue;
    let image;
    try {
      image = await loadImage(record.src);
    } catch (error) {
      continue;
    }
    const kind = record.kind === 'video' ? 'video' : 'photo';
    const candidate = {
      id: record.id,
      src: record.src,
      caption: cleanCaption(record.caption || '') || '我们的回忆',
      sample: false,
      kind,
      station: record.station,
      placement: record.placement,
      createdAt: record.createdAt || Date.now(),
      image,
    };
    if (kind === 'video' && record.videoBlob instanceof Blob) candidate.videoBlob = record.videoBlob;
    const placed = placeLoadedPhoto(candidate, state.photos, state.stationCount);
    if (!placed) continue;
    state.photos.push(placed.photo);
    state.stationCount = placed.stationCount;
  }
}

function refreshPhotos({ focusStation = null, animated = true } = {}) {
  stage.applyPhotos(state.photos, state.stationCount, {
    focusStation,
    immediate: !animated,
    preserveStation: true,
  });
  updateCountsUi();
}

async function persistPhoto(photo) {
  if (!photo || photo.sample) return true;
  try {
    await savePhotoRecord({
      id: photo.id,
      caption: photo.caption,
      src: photo.src,
      kind: photo.kind === 'video' ? 'video' : 'photo',
      station: photo.station,
      placement: photo.placement,
      videoBlob: photo.kind === 'video' ? photo.videoBlob : null,
      createdAt: photo.createdAt,
    });
    if (state.cloud && state.cloud.code && !state.treeReplacing) queueCloudSync();
    return true;
  } catch (error) {
    return false;
  }
}

async function handleFiles(fileList) {
  const files = Array.from(fileList || []);
  if (files.length === 0) return;
  if (state.uploadBusy) {
    showToast('正在把回忆藏进星星，稍等一下…');
    return;
  }

  const mediaFiles = files.filter((file) => isMediaFile(file));
  if (mediaFiles.length === 0) {
    showToast('这些文件不是图片或视频，换 JPG / PNG / WebP / MP4 / WebM 试试。');
    return;
  }

  const capacity = Math.max(0, MAX_PHOTOS - state.photos.length);
  if (capacity === 0) {
    showToast(`星海里已经藏满 ${MAX_PHOTOS} 段回忆啦，点开一颗星星可以把它取下来。`, 4600);
    return;
  }

  state.uploadBusy = true;
  state.persistFailed = false;
  dom.btnUpload.disabled = true;

  let targets = mediaFiles;
  let skippedByCapacity = 0;
  if (targets.length > capacity) {
    skippedByCapacity = targets.length - capacity;
    targets = targets.slice(0, capacity);
  }

  const added = [];
  let failed = 0;
  let firstFailure = '';

  for (const file of targets) {
    if (state.photos.length >= MAX_PHOTOS) {
      skippedByCapacity += 1;
      continue;
    }
    try {
      const processed = await fileToMedia(file);
      const image = await loadImage(processed.src);
      let allocation = allocateStation(state.photos, state.stationCount);
      if (!allocation) {
        skippedByCapacity += 1;
        continue;
      }
      // On an empty tree the first photo would otherwise land at the already
      // centred station and the "turn to receive" moment would be invisible.
      // Give that first memory the next scene so the tree visibly opens its
      // arms toward the meteor before settling on it.
      if (state.photos.length === 0
        && allocation.station === stage.getStationIndex()
        && state.stationCount > 1) {
        allocation = {
          station: (allocation.station + 1) % state.stationCount,
          stationCount: allocation.stationCount,
        };
      }
      const photo = {
        id: newId('memory'),
        src: processed.src,
        caption: processed.caption,
        sample: false,
        kind: processed.kind === 'video' ? 'video' : 'photo',
        station: allocation.station,
        createdAt: processed.createdAt,
        image,
      };
      if (photo.kind === 'video') photo.videoBlob = processed.videoBlob;
      state.photos.push(photo);
      state.stationCount = allocation.stationCount;
      added.push(photo);
      const saved = await persistPhoto(photo);
      if (!saved) state.persistFailed = true;
    } catch (error) {
      failed += 1;
      if (!firstFailure && error?.message) firstFailure = error.message;
    }
  }

  state.uploadBusy = false;
  dom.btnUpload.disabled = false;

  if (added.length === 0) {
    if (firstFailure) {
      showToast(`${firstFailure}。试试 JPG / PNG / WebP / MP4 / WebM 格式。`, 4600);
    } else {
      showToast('这些回忆没有添加成功，再试一次吧。');
    }
    return;
  }

  if (state.lightboxPhotoId) closeLightbox();
  if (state.entranceOpen) {
    hideEntranceError();
    dismissEntrance();
  }

  refreshPhotos({ focusStation: added[0].station, animated: true });
  stage.beginReceiveRotation(added[0].id, { duration: 1.9 });

  // Fresh photos wait behind their own shooting star. Each meteor streaks down
  // from the same side of the sky, bursts on arrival and leaves its photo star
  // behind while the tree turns to face the new scene.
  const newPhotoIds = added.map((photo) => photo.id);
  stage.launchPhotoMeteors(newPhotoIds, {
    startDelay: 0.3,
    stagger: newPhotoIds.length > 8 ? 0.14 : 0.22,
  });

  const notes = [];
  if (failed > 0) notes.push(`${failed} 项读取失败${firstFailure ? `（${firstFailure}）` : ''}`);
  if (skippedByCapacity > 0) notes.push(`${skippedByCapacity} 项超出容量未添加`);
  if (state.persistFailed) notes.push('浏览器没有保存成功，刷新后需要重新添加');
  let message = added.length === 1
    ? '流星划过 · 回忆正落进星星里'
    : `流星划过 · ${added.length} 段回忆正落进星星里`;
  if (notes.length > 0) message += `（${notes.join('，')}）`;
  showToast(message, 4600);
}

function finalizeCaption() {
  window.clearTimeout(captionDebounce);
  captionDebounce = null;
  if (!captionEditingId) return;
  const photo = findPhoto(captionEditingId);
  captionEditingId = null;
  if (!photo) return;

  const clean = (dom.lightboxCaption.value.trim() || '我们的回忆').slice(0, MAX_CAPTION_LENGTH);
  photo.caption = clean;
  if (state.lightboxPhotoId === photo.id) {
    dom.lightboxCaption.value = clean;
    dom.lightboxImg.alt = clean;
    if (photo.kind === 'video') dom.lightboxVideo.setAttribute('aria-label', clean || '视频');
  }
  if (stage) stage.syncPhotoCards(state.photos, state.stationCount);
  if (!photo.sample) {
    persistPhoto(photo).then((saved) => {
      if (!saved) showToast('标题改好了，但浏览器没有保存成功。', 3000);
    });
  }
}

// ---------------------------------------------------------------------------
// Lightbox
// ---------------------------------------------------------------------------

function lightboxBaseSize() {
  const viewport = dom.lightboxViewport;
  if (!viewport) return { width: 320, height: 320 };
  // clientWidth/Height ignore the card's entrance transform (scale .98), while
  // hidden scrollbars keep these values stable during zoom in/out.
  const availableWidth = Math.max(80, viewport.clientWidth - LIGHTBOX_PHOTO_PADDING);
  const availableHeight = Math.max(80, viewport.clientHeight - LIGHTBOX_PHOTO_PADDING);
  let aspect = 1;
  if (dom.lightboxVideo && !dom.lightboxVideo.hidden
    && dom.lightboxVideo.videoWidth > 0 && dom.lightboxVideo.videoHeight > 0) {
    aspect = dom.lightboxVideo.videoWidth / dom.lightboxVideo.videoHeight;
  } else if (dom.lightboxImg && !dom.lightboxImg.hidden
    && dom.lightboxImg.naturalWidth > 0 && dom.lightboxImg.naturalHeight > 0) {
    aspect = dom.lightboxImg.naturalWidth / dom.lightboxImg.naturalHeight;
  }
  aspect = clamp(aspect, 0.25, 4);
  let width;
  let height;
  if (aspect >= 1) {
    width = Math.min(availableWidth, availableHeight * aspect);
    height = width / aspect;
  } else {
    height = Math.min(availableHeight, availableWidth / aspect);
    width = height * aspect;
  }
  return { width: Math.max(1, width), height: Math.max(1, height) };
}

/**
 * Zoom is a real layout resize of the photograph, not transform:scale().
 * The image box grows inside a scrollable viewport, so the whole photograph
 * remains a single real element; when it is larger than the viewport the
 * viewport scrolls instead of magnifying a cropped local patch.
 */
function applyLightboxZoom(anchor = null) {
  if (!dom.lightboxViewport || !dom.lightboxImg) return;
  const zoom = clamp(state.lightboxZoom, 1, LIGHTBOX_ZOOM_MAX);
  state.lightboxZoom = zoom;
  const viewport = dom.lightboxViewport;
  const fit = lightboxBaseSize();
  const width = fit.width * zoom;
  const height = fit.height * zoom;
  for (const media of [dom.lightboxImg, dom.lightboxVideo]) {
    if (!media) continue;
    media.style.width = `${width.toFixed(2)}px`;
    media.style.height = `${height.toFixed(2)}px`;
    media.style.transform = '';
  }
  const zoomed = zoom > 1.0001;
  viewport.classList.toggle('is-zoomed', zoomed);
  if (anchor && zoomed) {
    // Preserve the viewport centre when the actual photo box changes size.
    viewport.scrollLeft = anchor.x * viewport.scrollWidth - viewport.clientWidth / 2;
    viewport.scrollTop = anchor.y * viewport.scrollHeight - viewport.clientHeight / 2;
  } else if (!zoomed) {
    viewport.scrollLeft = 0;
    viewport.scrollTop = 0;
  }
}

function resetLightboxZoom() {
  state.lightboxZoom = 1;
  state.lightboxPanX = 0;
  state.lightboxPanY = 0;
  state.lightboxDrag = null;
  dom.lightboxViewport?.classList.remove('is-panning');
  applyLightboxZoom();
}

function zoomLightboxBy(factor) {
  if (!state.lightboxPhotoId || !Number.isFinite(factor) || factor <= 0) return;
  const viewport = dom.lightboxViewport;
  let anchor = { x: 0.5, y: 0.5 };
  if (viewport && state.lightboxZoom > 1.0001
    && viewport.scrollWidth > 0 && viewport.scrollHeight > 0) {
    anchor = {
      x: (viewport.scrollLeft + viewport.clientWidth / 2) / viewport.scrollWidth,
      y: (viewport.scrollTop + viewport.clientHeight / 2) / viewport.scrollHeight,
    };
  }
  const nextZoom = clamp(state.lightboxZoom * factor, 1, LIGHTBOX_ZOOM_MAX);
  if (Math.abs(nextZoom - state.lightboxZoom) < 1e-5) return;
  state.lightboxZoom = nextZoom;
  applyLightboxZoom(anchor);
}

function panLightboxByNormalized(dx, dy) {
  if (!state.lightboxPhotoId || state.lightboxZoom <= 1.0001) return;
  if (!Number.isFinite(dx) || !Number.isFinite(dy)) return;
  const viewport = dom.lightboxViewport;
  if (!viewport) return;
  // The photo is a larger real layout box inside a scroll container now.
  viewport.scrollLeft -= dx * viewport.clientWidth;
  viewport.scrollTop -= dy * viewport.clientHeight;
}

function startLightboxPan(event) {
  if (!state.lightboxPhotoId || state.lightboxZoom <= 1.0001) return;
  const viewport = dom.lightboxViewport;
  if (!viewport) return;
  if (event.pointerType === 'mouse' && event.button !== 0) return;
  state.lightboxDrag = {
    pointerId: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    scrollLeft: viewport.scrollLeft,
    scrollTop: viewport.scrollTop,
  };
  viewport.classList.add('is-panning');
  try { dom.lightboxImg.setPointerCapture(event.pointerId); } catch (error) { /* synthetic pointers */ }
  event.preventDefault();
}

function moveLightboxPan(event) {
  const drag = state.lightboxDrag;
  if (!drag || drag.pointerId !== event.pointerId) return;
  const viewport = dom.lightboxViewport;
  if (!viewport) return;
  viewport.scrollLeft = drag.scrollLeft - (event.clientX - drag.startX);
  viewport.scrollTop = drag.scrollTop - (event.clientY - drag.startY);
  event.preventDefault();
}

function endLightboxPan(event) {
  const drag = state.lightboxDrag;
  if (!drag || drag.pointerId !== event.pointerId) return;
  state.lightboxDrag = null;
  dom.lightboxViewport?.classList.remove('is-panning');
  try { dom.lightboxImg.releasePointerCapture(event.pointerId); } catch (error) { /* already released */ }
}

function updateLightboxMeta() {
  if (!state.lightboxPhotoId) return;
  const photo = findPhoto(state.lightboxPhotoId);
  if (!photo) return;
  const index = state.photos.findIndex((item) => item.id === photo.id);
  dom.lightboxCount.textContent = `${index + 1} / ${state.photos.length}`;
  dom.lightboxStation.textContent = photo.kind === 'video' ? '视频回忆' : '照片回忆';
  const single = state.photos.length <= 1;
  dom.lightboxPrev.disabled = single;
  dom.lightboxNext.disabled = single;
}

function stopLightboxVideo({ clearSource = false } = {}) {
  const video = dom.lightboxVideo;
  if (!video) return;
  video.pause();
  if (!clearSource) return;
  if (video.getAttribute('src')) {
    video.removeAttribute('src');
    video.removeAttribute('poster');
    video.load();
  }
  video.dataset.photoId = '';
  video.hidden = true;
}

function revealVideoPoster(photo) {
  dom.lightboxVideo.hidden = true;
  dom.lightboxImg.hidden = false;
  if (dom.lightboxImg.src !== photo.src) dom.lightboxImg.src = photo.src;
  dom.lightboxImg.alt = photo.caption || '视频封面';
  applyLightboxZoom();
}

/**
 * Video metadata is loaded at boot, but the Blob is fetched from IndexedDB only
 * when the user actually opens this memory. A token prevents a slow load from
 * replacing a newer photo/video after the user has already navigated away.
 */
async function playLightboxVideo(photo) {
  const token = ++state.lightboxVideoToken;
  stopLightboxVideo({ clearSource: true });
  dom.lightboxImg.hidden = true;
  dom.lightboxVideo.hidden = false;
  dom.lightboxVideo.dataset.photoId = photo.id;
  dom.lightboxVideo.poster = photo.src;

  try {
    let blob = photo.videoBlob;
    if (!(blob instanceof Blob)) {
      blob = await loadVideoBlob(photo.id);
      if (blob instanceof Blob) photo.videoBlob = blob;
    }
    if (token !== state.lightboxVideoToken || state.lightboxPhotoId !== photo.id) return;
    if (!(blob instanceof Blob)) {
      revealVideoPoster(photo);
      showToast('这段视频的文件没有找到，只能先看封面。', 3600);
      return;
    }
    if (!photo.videoUrl) photo.videoUrl = URL.createObjectURL(blob);
    dom.lightboxVideo.src = photo.videoUrl;
    dom.lightboxVideo.load();
    const playing = dom.lightboxVideo.play?.();
    if (playing && typeof playing.catch === 'function') playing.catch(() => {});
  } catch (error) {
    if (token === state.lightboxVideoToken && state.lightboxPhotoId === photo.id) {
      revealVideoPoster(photo);
      showToast('这段视频暂时无法播放，只能看到封面。', 3600);
    }
  }
}

function renderLightbox() {
  if (!state.lightboxPhotoId) return;
  const photo = findPhoto(state.lightboxPhotoId);
  if (!photo) return;
  if (photo.kind === 'video') {
    dom.lightbox.setAttribute('aria-label', '查看视频');
    dom.lightboxVideo.setAttribute('aria-label', photo.caption || '视频');
    playLightboxVideo(photo);
  } else {
    state.lightboxVideoToken += 1;
    stopLightboxVideo({ clearSource: true });
    dom.lightbox.setAttribute('aria-label', '查看照片');
    dom.lightboxVideo.setAttribute('aria-label', '视频');
    dom.lightboxImg.hidden = false;
    if (dom.lightboxImg.src !== photo.src) dom.lightboxImg.src = photo.src;
    dom.lightboxImg.alt = photo.caption || '照片';
  }
  dom.lightboxCaption.value = photo.caption || '我们的回忆';
  dom.lightboxCaption.title = '点击可以修改回忆标题';
  updateLightboxMeta();
  applyLightboxZoom();
}

function openLightbox(photoId, { fromGesture = false } = {}) {
  if (!findPhoto(photoId) || state.entranceOpen) return;
  if (state.manageOpen) closeManageModal({ restoreFocus: false });
  finalizeCaption();
  state.lightboxPhotoId = photoId;
  resetLightboxZoom();
  state.lightboxReturnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  renderLightbox();
  window.clearTimeout(lightboxEnterTimer);
  dom.lightbox.classList.toggle('from-gesture', fromGesture);
  dom.lightbox.classList.add('is-open');
  if (fromGesture) {
    lightboxEnterTimer = window.setTimeout(() => {
      dom.lightbox.classList.remove('from-gesture');
      lightboxEnterTimer = null;
    }, 700);
  }
  dom.lightbox.setAttribute('aria-hidden', 'false');
  setStageInteractionEnabled();
  dismissHint();
  window.requestAnimationFrame(() => {
    dom.lightboxClose.focus({ preventScroll: true });
    if (state.lightboxPhotoId) applyLightboxZoom();
  });
}

function closeLightbox({ restoreFocus = true, skipCaption = false } = {}) {
  if (!state.lightboxPhotoId) return;
  if (!skipCaption) finalizeCaption();
  window.clearTimeout(captionDebounce);
  captionDebounce = null;
  captionEditingId = null;
  state.lightboxPhotoId = null;
  state.lightboxVideoToken += 1;
  resetLightboxZoom();
  stopLightboxVideo({ clearSource: true });
  dom.lightboxImg.hidden = false;
  window.clearTimeout(lightboxEnterTimer);
  lightboxEnterTimer = null;
  dom.lightbox.classList.remove('is-open', 'from-gesture');
  dom.lightbox.setAttribute('aria-hidden', 'true');
  if (document.activeElement === dom.lightboxCaption) dom.lightboxCaption.blur();
  setStageInteractionEnabled();
  if (restoreFocus && state.lightboxReturnFocus && document.contains(state.lightboxReturnFocus)) {
    const target = state.lightboxReturnFocus;
    if (typeof target.focus === 'function') target.focus({ preventScroll: true });
  }
  state.lightboxReturnFocus = null;
}

function navigateLightbox(direction) {
  if (!state.lightboxPhotoId) return;
  finalizeCaption();
  const currentIndex = state.photos.findIndex((photo) => photo.id === state.lightboxPhotoId);
  if (currentIndex < 0 || state.photos.length === 0) return;
  const nextIndex = (currentIndex + direction + state.photos.length) % state.photos.length;
  state.lightboxPhotoId = state.photos[nextIndex].id;
  resetLightboxZoom();
  renderLightbox();
  dom.lightboxCaption.blur();
  // Starting a new video should not leave the caption field focused; the
  // dialog itself keeps focus control through the close button.
  if (findPhoto(state.lightboxPhotoId)?.kind === 'video') {
    dom.lightboxClose.focus({ preventScroll: true });
  }
}

function removeCurrentPhoto() {
  const photoId = state.lightboxPhotoId;
  if (!photoId) return;
  const photo = findPhoto(photoId);
  if (!photo) return;

  window.clearTimeout(captionDebounce);
  captionDebounce = null;
  captionEditingId = null;

  state.photos = state.photos.filter((item) => item.id !== photoId);
  if (!photo.sample) deletePhotoRecord(photoId).catch(() => {});
  state.stationCount = trimTrailingEmptyStations(state.photos, state.stationCount);

  // Close the lightbox without flushing the deleted photo's caption.
  state.lightboxPhotoId = null;
  state.lightboxVideoToken += 1;
  resetLightboxZoom();
  stopLightboxVideo({ clearSource: true });
  if (photo.videoUrl) {
    URL.revokeObjectURL(photo.videoUrl);
    photo.videoUrl = null;
  }
  window.clearTimeout(lightboxEnterTimer);
  lightboxEnterTimer = null;
  dom.lightbox.classList.remove('is-open', 'from-gesture');
  dom.lightbox.setAttribute('aria-hidden', 'true');
  if (document.activeElement === dom.lightboxCaption) dom.lightboxCaption.blur();
  setStageInteractionEnabled();

  let focusStation = clamp(state.activeStation, 0, state.stationCount - 1);
  const counts = countByStation(state.photos, state.stationCount);
  if (counts[focusStation] === 0) {
    const nextPopulated = findPopulatedStation(state.photos, state.stationCount, focusStation);
    focusStation = nextPopulated >= 0 ? nextPopulated : 0;
  }

  if (state.photos.length === 0) {
    clearGiftMeta();
    clearCloudState({ updateUrl: true });
  }
  refreshPhotos({ focusStation, animated: true });
  if (state.photos.length > 0) queueCloudSync();
  showToast(state.photos.length === 0 ? '回忆已取下，可以随时添上新的回忆星' : '这段回忆已从星星里取回');
}

// ---------------------------------------------------------------------------
// Caption editing
// ---------------------------------------------------------------------------

function handleCaptionInput() {
  const photo = findPhoto(state.lightboxPhotoId);
  if (!photo) return;
  captionEditingId = photo.id;
  window.clearTimeout(captionDebounce);
  captionDebounce = window.setTimeout(() => finalizeCaption(), 420);
}

function handleCaptionKeydown(event) {
  if (event.key === 'Enter') {
    event.preventDefault();
    dom.lightboxCaption.blur();
    finalizeCaption();
  }
}

// ---------------------------------------------------------------------------
// Event wiring
// ---------------------------------------------------------------------------

function setupEventListeners() {
  dom.prevStation.addEventListener('click', () => {
    stage.rotateBy(TURN_BUTTON_STEP);
    dismissHint();
  });
  dom.nextStation.addEventListener('click', () => {
    stage.rotateBy(-TURN_BUTTON_STEP);
    dismissHint();
  });

  dom.zoomOut.addEventListener('click', () => {
    stage.zoomBy(1 / 1.16);
    dismissHint();
  });
  dom.zoomIn.addEventListener('click', () => {
    stage.zoomBy(1.16);
    dismissHint();
  });
  dom.zoomReadout.addEventListener('click', () => {
    stage.resetZoom();
    dismissHint();
  });

  dom.btnUpload.addEventListener('click', () => {
    dom.fileInput.click();
  });
  dom.fileInput.addEventListener('change', () => {
    const files = dom.fileInput.files;
    if (files && files.length > 0) handleFiles(files);
    dom.fileInput.value = '';
  });

  dom.enterCamera.addEventListener('click', startCameraFromEntrance);
  dom.enterBrowse.addEventListener('click', () => {
    if (isCameraBusy()) return;
    dismissEntrance();
  });

  dom.startCamera.addEventListener('click', startCameraFromPanel);
  dom.retryCamera.addEventListener('click', startCameraFromPanel);
  dom.stopCamera.addEventListener('click', stopCameraFromUi);
  dom.gestureSelectionStop.addEventListener('click', stopCameraFromUi);
  dom.btnCamera.addEventListener('click', toggleCameraFromUi);
  dom.hideCameraPreview.addEventListener('click', hideCameraPreview);
  dom.showCameraPreview.addEventListener('click', showCameraPreview);
  dom.dismissCameraError.addEventListener('click', () => {
    state.cameraPhase = 'idle';
    state.cameraError = null;
    showCameraPanel('idle');
    updateCameraToggleUi('idle');
  });

  dom.btnTheme.addEventListener('click', openThemeModal);
  dom.enterTheme.addEventListener('click', openThemeModal);
  dom.themeClose.addEventListener('click', () => closeThemeModal());
  dom.themeModal.addEventListener('click', (event) => {
    if (event.target === dom.themeModal) closeThemeModal();
  });
  document.querySelectorAll('[data-tree-theme]').forEach((button) => {
    button.addEventListener('click', () => {
      const next = button.dataset.treeTheme;
      closeThemeModal({ restoreFocus: false });
      applyTreeTheme(next);
    });
  });

  dom.btnManage.addEventListener('click', openManageModal);
  dom.manageClose.addEventListener('click', () => closeManageModal());
  dom.manageCancel.addEventListener('click', () => closeManageModal());
  dom.manageDelete.addEventListener('click', deleteSelectedPhotos);
  dom.manageSelectAll.addEventListener('click', () => {
    const allSelected = state.photos.length > 0 && state.manageSelection.size === state.photos.length;
    state.manageSelection = allSelected
      ? new Set()
      : new Set(state.photos.map((photo) => photo.id));
    renderManageList();
  });
  dom.manageList.addEventListener('change', (event) => {
    const input = event.target instanceof HTMLElement ? event.target.closest('.manage-check') : null;
    if (!input) return;
    const item = input.closest('.manage-item');
    const photoId = item?.dataset.photoId;
    if (!photoId) return;
    if (input.checked) state.manageSelection.add(photoId);
    else state.manageSelection.delete(photoId);
    item.classList.toggle('is-selected', input.checked);
    updateManageUi();
  });
  dom.manageModal.addEventListener('click', (event) => {
    if (event.target === dom.manageModal) closeManageModal();
  });

  dom.btnGift.addEventListener('click', openGiftModal);
  dom.enterGift.addEventListener('click', () => {
    if (state.entranceOpen) dismissEntrance();
    openGiftModal();
  });
  dom.giftClose.addEventListener('click', () => closeGiftModal());
  dom.giftCancel.addEventListener('click', () => closeGiftModal());
  dom.giftModal.addEventListener('click', (event) => {
    if (event.target === dom.giftModal) closeGiftModal();
  });
  dom.giftExport.addEventListener('click', exportGift);
  dom.giftImport.addEventListener('click', pickGiftFile);
  dom.giftFileInput.addEventListener('change', handleGiftFileInput);
  dom.giftCloudCreate.addEventListener('click', () => handleCloudCreate(false));
  dom.giftCloudNew.addEventListener('click', () => handleCloudCreate(true));
  dom.giftCopy.addEventListener('click', async () => {
    const copied = await copyCloudLink();
    if (state.cloud) {
      state.cloudMessage = copied
        ? '链接已复制。这是当前树的快照；对方添加后需要再生成一条新链接发回来。'
        : '浏览器没有允许自动复制，请点上面的输入框手动复制。';
      updateCloudUi();
    }
  });

  dom.btnMusic.addEventListener('click', toggleMusic);
  dom.bgMusic?.addEventListener('error', handleMusicError);
  document.addEventListener('pointerdown', unlockMusicFromGesture, { passive: true });
  document.addEventListener('keydown', unlockMusicFromGesture);
  dom.musicGateStart.addEventListener('click', handleMusicGateStart);
  dom.musicGateSkip.addEventListener('click', handleMusicGateSkip);

  dom.btnFullscreen.addEventListener('click', toggleFullscreen);
  document.addEventListener('fullscreenchange', () => {
    const active = Boolean(document.fullscreenElement);
    dom.btnFullscreen.title = active ? '退出全屏' : '全屏';
    dom.btnFullscreen.setAttribute('aria-label', active ? '退出全屏' : '切换全屏');
  });

  dom.lightboxClose.addEventListener('click', () => closeLightbox());
  dom.lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
  dom.lightboxNext.addEventListener('click', () => navigateLightbox(1));
  dom.lightboxDelete.addEventListener('click', removeCurrentPhoto);
  dom.lightboxCaption.addEventListener('input', handleCaptionInput);
  dom.lightboxCaption.addEventListener('keydown', handleCaptionKeydown);
  dom.lightboxCaption.addEventListener('blur', finalizeCaption);
  dom.lightboxImg.addEventListener('pointerdown', startLightboxPan);
  dom.lightboxImg.addEventListener('pointermove', moveLightboxPan);
  dom.lightboxImg.addEventListener('pointerup', endLightboxPan);
  dom.lightboxImg.addEventListener('pointercancel', endLightboxPan);
  dom.lightboxVideo.addEventListener('loadedmetadata', () => {
    if (state.lightboxPhotoId && !dom.lightboxVideo.hidden) applyLightboxZoom();
  });
  window.addEventListener('resize', () => {
    if (state.lightboxPhotoId) applyLightboxZoom();
  });
  dom.lightboxVideo.addEventListener('error', () => {
    if (!dom.lightboxVideo.getAttribute('src') || dom.lightboxVideo.hidden) return;
    const photo = findPhoto(state.lightboxPhotoId);
    if (!photo || photo.kind !== 'video') return;
    state.lightboxVideoToken += 1;
    revealVideoPoster(photo);
    showToast('这段视频在当前浏览器里播放不了，只能看到封面。', 3600);
  });
  dom.lightbox.addEventListener('click', (event) => {
    if (event.target === dom.lightbox) closeLightbox();
  });

  dom.stage.addEventListener('pointerdown', dismissHint, true);
  dom.stage.addEventListener('wheel', dismissHint, { capture: true, passive: true });

  dom.skipTreeShow.addEventListener('click', finishTreeShowUi);
  window.addEventListener('keydown', handleGlobalKeydown);
  window.addEventListener('dragenter', handleDragEnter);
  window.addEventListener('dragover', handleDragOver);
  window.addEventListener('dragleave', handleDragLeave);
  window.addEventListener('drop', handleDrop);
  window.addEventListener('beforeunload', () => camera?.stop());
}

function handleGlobalKeydown(event) {
  if (state.audioGateOpen) return;
  if (state.treeShowActive) {
    if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      finishTreeShowUi();
    }
    return;
  }
  if (state.themeOpen) {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeThemeModal();
    }
    return;
  }
  const target = event.target;
  const typing = target instanceof HTMLElement
    && (target.tagName === 'INPUT'
      || target.tagName === 'TEXTAREA'
      || target.isContentEditable
      || target === dom.lightboxVideo);

  if (state.giftOpen) {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeGiftModal();
    }
    return;
  }

  if (state.manageOpen) {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeManageModal();
    }
    return;
  }

  if (state.lightboxPhotoId) {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeLightbox();
      return;
    }
    if (typing) return;
    if (event.key === 'c' || event.key === 'C') {
      if (event.repeat) return;
      if (isCameraEnabledOrStarting()) stopCameraFromUi();
      return;
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      navigateLightbox(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      navigateLightbox(1);
    }
    return;
  }

  if (state.entranceOpen || typing) return;
  if (event.ctrlKey || event.metaKey || event.altKey) return;

  if (event.key === 'ArrowLeft') {
    event.preventDefault();
    stage.rotateBy(TURN_BUTTON_STEP);
    dismissHint();
  } else if (event.key === 'ArrowRight') {
    event.preventDefault();
    stage.rotateBy(-TURN_BUTTON_STEP);
    dismissHint();
  } else if (event.key === '+' || event.key === '=') {
    if (event.repeat) return;
    event.preventDefault();
    stage.zoomBy(1.16);
    dismissHint();
  } else if (event.key === '-' || event.key === '_') {
    if (event.repeat) return;
    event.preventDefault();
    stage.zoomBy(1 / 1.16);
    dismissHint();
  } else if (event.key === 'ArrowUp') {
    event.preventDefault();
    stage.panByWorld(-0.38);
    dismissHint();
  } else if (event.key === 'ArrowDown') {
    event.preventDefault();
    stage.panByWorld(0.38);
    dismissHint();
  } else if (event.key === '0') {
    toStageResetZoom();
  } else if (event.key === 'u' || event.key === 'U') {
    if (!event.repeat) dom.fileInput.click();
  } else if (event.key === 'c' || event.key === 'C') {
    if (event.repeat) return;
    toggleCameraFromUi();
  } else if (event.key === 'f' || event.key === 'F') {
    if (!event.repeat) toggleFullscreen();
  }
}

function toStageResetZoom() {
  stage.resetZoom();
  dismissHint();
}

async function toggleFullscreen() {
  try {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  } catch (error) {
    showToast('当前浏览器没有允许进入全屏。');
  }
}

function dataTransferHasFiles(event) {
  const types = event.dataTransfer?.types;
  return Boolean(types) && Array.from(types).includes('Files');
}

function handleDragEnter(event) {
  if (!dataTransferHasFiles(event)) return;
  event.preventDefault();
  dragDepth += 1;
  document.body.classList.add('is-dragging');
}

function handleDragOver(event) {
  if (!dataTransferHasFiles(event)) return;
  event.preventDefault();
  if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy';
}

function handleDragLeave(event) {
  if (!dataTransferHasFiles(event)) return;
  dragDepth = Math.max(0, dragDepth - 1);
  if (dragDepth === 0) document.body.classList.remove('is-dragging');
}

function handleDrop(event) {
  if (!event.dataTransfer) return;
  event.preventDefault();
  dragDepth = 0;
  document.body.classList.remove('is-dragging');
  if (state.giftOpen || state.manageOpen) return;
  if (event.dataTransfer.files && event.dataTransfer.files.length > 0) {
    handleFiles(event.dataTransfer.files);
  }
}

// ---------------------------------------------------------------------------
// Boot
// ---------------------------------------------------------------------------

function handleFatal(error) {
  console.error(error);
  if (dom.boot) {
    dom.boot.classList.add('is-done');
    dom.boot.hidden = true;
  }
  dom.fatal.classList.remove('is-hidden');
  if (error && /webgl|context/i.test(String(error.message))) {
    dom.fatalText.textContent = '这个浏览器无法启动 3D 场景。请换用较新的 Edge、Chrome 或 Safari，并确认已开启硬件加速。';
  }
}

const QUALITY_MESSAGES = [
  '',
  '已自动关闭实时阴影，保留泛光与圣诞树细节',
  '已切换到流畅画面：关闭泛光并降低内部渲染分辨率',
  '已启用最低负载模式：保留树、照片和真实背景，30 帧绘制',
];

/** Pick a sensible starting point from hardware hints before the first frames. */
function pickInitialRenderQuality() {
  try {
    const gl = stage.renderer.getContext();
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererName = String(debugInfo
      ? gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL)
      : '');
    // Software rendering (VMs, remote desktops, disabled hardware acceleration)
    // is far too slow for bloom. Start in the lightest mode immediately.
    if (/swiftshader|llvmpipe|software|basic render/i.test(rendererName)) return 3;
    const mobile = window.matchMedia?.('(max-width: 720px)')?.matches;
    if (mobile) return 1;
    const cores = navigator.hardwareConcurrency || 8;
    const memory = navigator.deviceMemory || 8;
    const dpr = window.devicePixelRatio || 1;
    if ((cores <= 4 || memory <= 4) && dpr >= 1.5) return 1;
    if (cores <= 2 || memory <= 2) return 2;
    return 0;
  } catch {
    return 0;
  }
}

function setRenderQuality(level, { auto = false } = {}) {
  if (!stage) return 0;
  const previous = stage.quality;
  const next = stage.setQuality(level);
  if (auto && next !== previous) {
    showToast(QUALITY_MESSAGES[next] || '已调整画面质量', 3200);
  }
  return next;
}

function startRenderLoop() {
  if (animationStarted) return;
  animationStarted = true;
  let lastTime = performance.now();
  let perfWindowStart = performance.now();
  let perfFrames = 0;
  let perfSlowFrames = 0;
  let slowWindows = 0;
  let warmupUntil = perfWindowStart + 1800;
  let lastAdjustAt = 0;

  const frame = (nowMs) => {
    window.requestAnimationFrame(frame);
    const rawMs = Math.max(0, nowMs - lastTime);
    const dt = Math.min(0.05, rawMs / 1000);
    lastTime = nowMs;
    camera?.update(nowMs);
    stage.update(dt, nowMs / 1000, nowMs);
    if (state.treeShowActive) {
      if (stage.getTreeShowProgress() >= 0.77) dom.merryChristmas?.classList.add('is-visible');
      if (!stage.treeShowActive) finishTreeShowUi();
    }
    updateGiftDedicationProgress(state.treeShowActive
      ? (stage.getTreeGrowProgress?.() ?? 1)
      : 1);
    stage.render(nowMs);
    updateGestureSelection();

    perfFrames += 1;
    if (rawMs > 32 && rawMs < 1000) perfSlowFrames += 1;
    if (document.hidden) {
      perfFrames = 0;
      perfSlowFrames = 0;
      perfWindowStart = nowMs;
      return;
    }
    const elapsed = nowMs - perfWindowStart;
    if (elapsed < 1200) return;
    const fps = perfFrames * 1000 / elapsed;
    const slowRatio = perfFrames > 0 ? perfSlowFrames / perfFrames : 0;
    perfFrames = 0;
    perfSlowFrames = 0;
    perfWindowStart = nowMs;
    // Ignore a tab that was in the background or a debugger pause.
    if (elapsed > 3000 || nowMs < warmupUntil || nowMs - lastAdjustAt < 2200) return;
    if (stage.quality >= 3) {
      slowWindows = 0;
      return;
    }
    if (fps < 44 || slowRatio > 0.18) slowWindows += 1;
    else slowWindows = Math.max(0, slowWindows - 1);
    if (slowWindows >= 2) {
      slowWindows = 0;
      lastAdjustAt = nowMs;
      warmupUntil = nowMs + 1200;
      setRenderQuality(stage.quality + 1, { auto: true });
    }
  };
  window.requestAnimationFrame(frame);
}

async function init() {
  // Every page load is a music-led tree reveal: Jingle Bells must play while
  // the tree is appearing, regardless of the sender's music toggle or a
  // previous visit's saved "off" preference. Muting from the topbar still
  // works for the current visit, but a fresh open always starts music-first
  // (and shows the tap gate if the browser blocks autoplay).
  const linkCodeAtBoot = readLinkCodeFromHash();
  state.musicEnabled = true;
  state.treeTheme = readTreeThemePreference();
  state.cameraPreviewHidden = readCameraPreviewHidden();
  updateMusicUi();
  await loadInitialPhotos();
  state.bootGiftLink = Boolean(linkCodeAtBoot);
  state.linkHydrating = state.bootGiftLink;
  state.bootLinkPromise = state.bootGiftLink
    ? new Promise((resolve) => { state.resolveBootLink = resolve; })
    : null;
  state.giftMeta = readStoredGiftMeta();
  state.cloud = null;
  // Keep the station count chosen by the empty/saved-photo loader; the Stage
  // constructor's initial station callback must not replace it with its default.
  const initialStationCount = state.stationCount;

  stage = new Stage(dom.stage, {
    theme: state.treeTheme,
    onStationChange: handleStationChange,
    onPhotoClick: handlePhotoClick,
    onPhotoMove: handlePhotoMove,
    onZoomChange: handleZoomChange,
  });
  const initialQuality = pickInitialRenderQuality();
  if (initialQuality > 0) setRenderQuality(initialQuality);
  // Hold the tree steady behind the boot / music gate. The opening (and its
  // gift dedication and photo hanging) starts only once Jingle Bells has
  // actually been unlocked, so the tree is never shown in silence.
  const wantsInitialOpening = state.treeTheme === 'silver' && !prefersReducedMotion();
  if (state.treeTheme === 'silver') stage.finishTreeShow();
  else stage.setTreeShowActive(false);
  state.treeShowActive = false;
  document.body.classList.remove('tree-show-active');
  dom.merryChristmas?.classList.toggle('is-visible', !wantsInitialOpening);

  camera = new CameraGestureController({
    video: dom.camVideo,
    canvas: dom.camCanvas,
    onFrame: handleGestureFrame,
    onPhase: handleCameraPhase,
    onVideoSize: (width, height) => {
      dom.camMedia.style.aspectRatio = `${width} / ${height}`;
    },
    onError: (error) => {
      handleCameraPhase('error', error);
    },
  });
  camera.setPreviewEnabled(false);
  updateCameraToggleUi('idle');
  updateCameraPreviewUi();
  updateThemeUi();
  renderGiftDedication();

  setupEventListeners();

  state.stationCount = initialStationCount;
  stage.applyPhotos(state.photos, initialStationCount, {
    focusStation: 0,
    immediate: true,
    preserveStation: false,
  });
  state.activeStation = stage.stationIndex;
  state.stationCount = stage.stationCount;
  state.uiStationCount = 0;
  syncStationUi(state.stationCount, state.activeStation);
  updateZoomUi(stage.targetScale);
  setStageInteractionEnabled();
  startRenderLoop();
  // Load and warm the hand model off the main thread while the visitor is
  // still looking at the entrance scene. Clicking "开启手势" then opens
  // quickly instead of only starting an ~18 MB download at that moment.
  window.setTimeout(() => camera?.prewarm(), 900);
  updateCloudUi();

  if (state.debug) {
    window.__xmas = {
      stage,
      camera,
      state,
      dom,
      refreshPhotos,
      handleFiles,
      openLightbox,
      closeLightbox,
      navigateLightbox,
      removeCurrentPhoto,
      finalizeCaption,
      openManageModal,
      closeManageModal,
      deleteSelectedPhotos,
      openGiftModal,
      closeGiftModal,
      exportGift,
      pickGiftFile,
      handleGiftFileInput,
      replaceTreeWithGift,
      handleCloudCreate,
      hydrateCloudFromUrl,
      clearCloudState,
      updateCloudUi,
      toggleMusic,
      startMusicIfEnabled,
      setRenderQuality,
      setTreeTheme: applyTreeTheme,
      openThemeModal,
      zoomLightboxBy,
      panLightboxByNormalized,
      handleGestureFrame,
      handlePhotoMove,
      startInitialExperience,
      bootExperience,
      handleMusicGateStart,
      showMusicGate,
    };
  }
  if (state.bootGiftLink) {
    window.setTimeout(() => {
      hydrateCloudFromUrl({ fromBootLink: true }).catch(() => {}).finally(() => {
        state.linkHydrating = false;
        state.resolveBootLink?.();
        state.resolveBootLink = null;
        updateMusicGateCopy();
      });
    }, 80);
  }
  bootExperience().catch(() => {});
}

init().catch(handleFatal);
