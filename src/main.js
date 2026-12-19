import './style.css';
import { Stage } from './stage.js';
import { CameraGestureController, describeCameraError } from './gesture.js';
import { DEFAULT_GESTURE_OPTIONS } from './gesture-mapping.js';
import { stationName } from './content.js';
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
import { TAU, clamp, mod, pad2 } from './utils.js';

const $ = (selector) => document.querySelector(selector);

const dom = {
  stage: $('#stage'),
  boot: $('#boot'),
  entrance: $('#entrance'),
  entranceError: $('#entrance-error'),
  enterCamera: $('#enter-camera'),
  enterBrowse: $('#enter-browse'),
  btnUpload: $('#btn-upload'),
  btnManage: $('#btn-manage'),
  btnFullscreen: $('#btn-fullscreen'),
  fileInput: $('#file-input'),
  stationRail: $('#station-rail'),
  stationCount: $('#station-count'),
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
  retryCamera: $('#retry-camera'),
  dismissCameraError: $('#dismiss-camera-error'),
  gestureSelection: $('#gesture-selection'),
  gestureThumb: $('#gesture-thumb'),
  gestureSelectionLabel: $('#gesture-selection-label'),
  gestureSelectionHint: $('#gesture-selection-hint'),
  gestureSelectionStop: $('#gesture-selection-stop'),
  lightbox: $('#lightbox'),
  lightboxViewport: $('.lb-media-viewport'),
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
  cameraPhase: 'idle',
  cameraError: null,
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
  uploadBusy: false,
  persistFailed: false,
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
/** After a two-finger wave exits the viewer, ignore the trailing wave. */
const VIEWER_EXIT_COOLDOWN_MS = 450;
/**
 * A short deliberate horizontal stroke advances one stop. This is fixed and
 * independent of how many scenes/photos exist, so sparse photo positions do
 * not make turning harder.
 */
const GESTURE_ROTATION_STEP = TAU / 12;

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
  dom.stationCount.textContent = `${state.stationCount} 个视角`;
}

function updateZoomUi(scale) {
  const percent = Math.round(scale * 100);
  dom.zoomReadout.textContent = `${percent}%`;
  dom.zoomReadout.classList.toggle('is-custom', percent !== 100);
  dom.zoomReadout.setAttribute('aria-label', `当前视图放大 ${percent}%，点击恢复 100%`);
}

function rebuildStationRail(count) {
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < count; i += 1) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'station-item';
    button.dataset.station = String(i);
    button.setAttribute('aria-label', `第 ${i + 1} 幕 · ${stationName(i)}`);
    const number = document.createElement('span');
    number.className = 'station-num';
    number.textContent = pad2(i + 1);
    const name = document.createElement('span');
    name.className = 'station-name';
    name.textContent = stationName(i);
    button.append(number, name);
    fragment.appendChild(button);
  }
  dom.stationRail.replaceChildren(fragment);
  state.uiStationCount = count;
}

function syncStationUi(stationCount, activeIndex) {
  if (state.uiStationCount !== stationCount) rebuildStationRail(stationCount);
  for (const button of dom.stationRail.querySelectorAll('.station-item')) {
    const index = Number(button.dataset.station);
    const active = index === activeIndex;
    button.classList.toggle('is-active', active);
    if (active) button.setAttribute('aria-current', 'true');
    else button.removeAttribute('aria-current');
  }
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
  stage.setInputEnabled(!state.entranceOpen && !state.lightboxPhotoId && !state.manageOpen);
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
    meta.textContent = `第 ${pad2(photo.station + 1)} 幕 · ${stationName(photo.station)}${photo.sample ? ' · 示例' : ''}`;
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
    } else if (gesture.mode === 'rotate') {
      mode = 'rotate';
      label = state.lightboxPhotoId
        ? (gesture.twoFinger ? '观看中 · 双指左右挥动退出' : '观看中 · 左右移动照片')
        : (gesture.twoFinger ? '双指左右 · 转动星夜' : '伸出手指或张开手掌');
    } else if (gesture.mode === 'pan') {
      mode = 'pan';
      label = state.lightboxPhotoId
        ? '观看中 · 四指上下移动照片'
        : '四指上下 · 移动画面';
    } else if (gesture.pointerActive) {
      label = state.lightboxPhotoId
        ? '观看中 · 一根放大 / 握拳缩小 · 双指左右挥动退出'
        : '双指左右转动 · 四指上下弯动';
    } else {
      label = '双指左右转动 · 握拳缩小';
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
      text: '第一次打开会加载手势模型，请稍等片刻',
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
    showToast(state.photos.length === 0
      ? '手势已在后台运行 · 先点右上角「添加回忆」'
      : '手势已在后台运行 · 把想看的回忆星移到中央，比个 OK 打开');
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
  if (state.manageOpen) {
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
    } else if (gesture.hasHand && zoomed && !gesture.twoFinger
      && gesture.mode === 'rotate' && gesture.rotate !== 0) {
      panLightboxByNormalized(
        -gesture.rotate / DEFAULT_GESTURE_OPTIONS.rotateSensitivity,
        0,
      );
    } else if (gesture.hasHand && zoomed && gesture.mode === 'pan' && gesture.pan !== 0) {
      panLightboxByNormalized(0, gesture.pan);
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
    } else if (gesture.mode === 'rotate') {
      if (!gesture.twoFinger) {
        // Only the two raised fingers turn the tree. A pointing finger or an
        // open palm moving sideways is ignored here, so one-finger zoom-in and
        // four-finger vertical bending never cause an accidental turn.
        resetGestureRotationBudget();
      } else if (gesture.rotate !== 0) {
        // Turn one stop per notch of finger travel. Lifting / returning the
        // hand ends the stroke; a larger sweep crosses more stops.
        const step = GESTURE_ROTATION_STEP;
        const sign = Math.sign(gesture.rotate);
        if (state.gestureRotationSign !== 0 && state.gestureRotationSign !== sign) {
          state.gestureRotationAccum = 0;
        }
        state.gestureRotationSign = sign;
        state.gestureRotationAccum += gesture.rotate;
        const steps = Math.trunc(state.gestureRotationAccum / step);
        if (steps !== 0) {
          state.gestureRotationAccum -= steps * step;
          const direction = Math.sign(steps);
          for (let i = 0; i < Math.abs(steps); i += 1) stage.stepPhoto(-direction);
        }
      }
    } else if (gesture.mode === 'pan' && gesture.pan !== 0) {
      resetGestureRotationBudget();
      stage.panByNormalized(gesture.pan, 1);
    } else if (gesture.mode === 'pan') {
      resetGestureRotationBudget();
    } else if (gesture.zoom !== 1 && (gesture.mode === 'zoom-in' || gesture.mode === 'zoom-out')) {
      stage.zoomBy(gesture.zoom);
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
      const allocation = allocateStation(state.photos, state.stationCount);
      if (!allocation) {
        skippedByCapacity += 1;
        continue;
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

  // Fresh photos wait behind their own shooting star. Each meteor streaks down
  // from the sky, bursts on arrival and leaves its photo star behind.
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

function applyLightboxZoom() {
  const scale = state.lightboxZoom;
  const zoomed = scale > 1.0001;
  if (zoomed && dom.lightboxViewport) {
    const { width, height } = dom.lightboxViewport.getBoundingClientRect();
    const maxX = Math.max(0, width * (scale - 1) / 2);
    const maxY = Math.max(0, height * (scale - 1) / 2);
    state.lightboxPanX = clamp(state.lightboxPanX, -maxX, maxX);
    state.lightboxPanY = clamp(state.lightboxPanY, -maxY, maxY);
  } else {
    state.lightboxPanX = 0;
    state.lightboxPanY = 0;
  }
  const transform = zoomed
    ? `translate3d(${state.lightboxPanX.toFixed(2)}px, ${state.lightboxPanY.toFixed(2)}px, 0) scale(${scale})`
    : '';
  if (dom.lightboxImg) dom.lightboxImg.style.transform = transform;
  if (dom.lightboxVideo) dom.lightboxVideo.style.transform = transform;
  dom.lightboxViewport?.classList.toggle('is-zoomed', zoomed);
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
  state.lightboxZoom = clamp(state.lightboxZoom * factor, 1, LIGHTBOX_ZOOM_MAX);
  applyLightboxZoom();
}

function panLightboxByNormalized(dx, dy) {
  if (!state.lightboxPhotoId || state.lightboxZoom <= 1.0001) return;
  if (!Number.isFinite(dx) || !Number.isFinite(dy)) return;
  const rect = dom.lightboxViewport?.getBoundingClientRect();
  if (!rect) return;
  state.lightboxPanX += dx * rect.width;
  state.lightboxPanY += dy * rect.height;
  applyLightboxZoom();
}

function startLightboxPan(event) {
  if (!state.lightboxPhotoId || state.lightboxZoom <= 1.0001) return;
  if (event.pointerType === 'mouse' && event.button !== 0) return;
  state.lightboxDrag = {
    pointerId: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    panX: state.lightboxPanX,
    panY: state.lightboxPanY,
  };
  dom.lightboxViewport?.classList.add('is-panning');
  try { dom.lightboxImg.setPointerCapture(event.pointerId); } catch (error) { /* synthetic pointers */ }
  event.preventDefault();
}

function moveLightboxPan(event) {
  const drag = state.lightboxDrag;
  if (!drag || drag.pointerId !== event.pointerId) return;
  state.lightboxPanX = drag.panX + event.clientX - drag.startX;
  state.lightboxPanY = drag.panY + event.clientY - drag.startY;
  applyLightboxZoom();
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
  dom.lightboxStation.textContent = `第 ${pad2(photo.station + 1)} 幕 · ${stationName(photo.station)}`;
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

  refreshPhotos({ focusStation, animated: true });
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
  dom.stationRail.addEventListener('click', (event) => {
    const button = event.target.closest('.station-item');
    if (!button || !stage) return;
    stage.goToStation(Number(button.dataset.station));
    dismissHint();
  });

  dom.prevStation.addEventListener('click', () => {
    stage.stepPhoto(-1);
    dismissHint();
  });
  dom.nextStation.addEventListener('click', () => {
    stage.stepPhoto(1);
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
  dom.stopCamera.addEventListener('click', () => camera?.stop());
  dom.gestureSelectionStop.addEventListener('click', () => camera?.stop());
  dom.dismissCameraError.addEventListener('click', () => {
    state.cameraPhase = 'idle';
    state.cameraError = null;
    showCameraPanel('idle');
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

  window.addEventListener('keydown', handleGlobalKeydown);
  window.addEventListener('dragenter', handleDragEnter);
  window.addEventListener('dragover', handleDragOver);
  window.addEventListener('dragleave', handleDragLeave);
  window.addEventListener('drop', handleDrop);
  window.addEventListener('beforeunload', () => camera?.stop());
}

function handleGlobalKeydown(event) {
  const target = event.target;
  const typing = target instanceof HTMLElement
    && (target.tagName === 'INPUT'
      || target.tagName === 'TEXTAREA'
      || target.isContentEditable
      || target === dom.lightboxVideo);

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
      if (state.cameraPhase === 'active') camera?.stop();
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
    stage.stepPhoto(-1);
    dismissHint();
  } else if (event.key === 'ArrowRight') {
    event.preventDefault();
    stage.stepPhoto(1);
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
    if (state.cameraPhase === 'active') camera?.stop();
    else startCameraFromPanel();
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

function startRenderLoop() {
  if (animationStarted) return;
  animationStarted = true;
  let lastTime = performance.now();

  const frame = (nowMs) => {
    window.requestAnimationFrame(frame);
    const dt = Math.min(0.05, Math.max(0, (nowMs - lastTime) / 1000));
    lastTime = nowMs;
    camera?.update(nowMs);
    stage.update(dt, nowMs / 1000, nowMs);
    stage.render();
    updateGestureSelection();
  };
  window.requestAnimationFrame(frame);
}

async function init() {
  await loadInitialPhotos();
  // Keep the station count chosen by the empty/saved-photo loader; the Stage
  // constructor's initial station callback must not replace it with its default.
  const initialStationCount = state.stationCount;

  stage = new Stage(dom.stage, {
    onStationChange: handleStationChange,
    onPhotoClick: handlePhotoClick,
    onPhotoMove: handlePhotoMove,
    onZoomChange: handleZoomChange,
  });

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

  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      dom.boot.classList.add('is-done');
      window.setTimeout(() => {
        dom.boot.hidden = true;
      }, 900);
    });
  });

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
      zoomLightboxBy,
      panLightboxByNormalized,
      handleGestureFrame,
      handlePhotoMove,
    };
  }
}

init().catch(handleFatal);
