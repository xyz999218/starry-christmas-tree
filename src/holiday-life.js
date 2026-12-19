import * as THREE from 'three';

/**
 * Hand-painted, naturalistic reindeer silhouettes with warm rim light and a
 * small brass bell. They stand in the snow on the same plane as the gift
 * boxes, so the scene feels like a quiet Christmas Eve clearing without
 * introducing a clashing cartoon character.
 */
function makeReindeerTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const TAU = Math.PI * 2;

  // Soft contact shadow.
  const shadow = ctx.createRadialGradient(258, 466, 10, 258, 466, 195);
  shadow.addColorStop(0, 'rgba(2, 5, 15, 0.52)');
  shadow.addColorStop(0.55, 'rgba(2, 5, 15, 0.22)');
  shadow.addColorStop(1, 'rgba(2, 5, 15, 0)');
  ctx.fillStyle = shadow;
  ctx.beginPath();
  ctx.ellipse(258, 466, 198, 30, 0, 0, TAU);
  ctx.fill();

  const fur = ctx.createLinearGradient(80, 150, 390, 470);
  fur.addColorStop(0, '#73543b');
  fur.addColorStop(0.35, '#39261f');
  fur.addColorStop(0.75, '#20161b');
  fur.addColorStop(1, '#11121b');
  ctx.fillStyle = fur;
  ctx.strokeStyle = fur;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Warm rim from the tree lights on the chest and head.
  const rim = ctx.createLinearGradient(280, 185, 415, 330);
  rim.addColorStop(0, '#d6b98f');
  rim.addColorStop(0.45, '#9e6d45');
  rim.addColorStop(1, 'rgba(44, 28, 24, 0)');

  const drawLeg = (x1, y1, x2, y2, width) => {
    ctx.strokeStyle = fur;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo((x1 + x2) / 2 - 5, (y1 + y2) / 2, x2, y2);
    ctx.stroke();
    ctx.fillStyle = '#1b1419';
    ctx.beginPath();
    ctx.ellipse(x2 + 3, y2 + 2, width * 0.62, width * 0.38, 0.12, 0, TAU);
    ctx.fill();
  };

  // Back legs, slightly darker and behind the body.
  drawLeg(172, 340, 148, 452, 17);
  drawLeg(205, 350, 204, 458, 15);
  // Front legs.
  drawLeg(286, 345, 297, 457, 16);
  drawLeg(260, 350, 266, 460, 14);

  // Torso, tail and neck.
  ctx.fillStyle = fur;
  ctx.strokeStyle = fur;
  ctx.beginPath();
  ctx.ellipse(226, 312, 109, 55, -0.08, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(130, 300, 17, 12, -0.45, 0, TAU);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(292, 285);
  ctx.quadraticCurveTo(318, 230, 352, 205);
  ctx.quadraticCurveTo(374, 187, 395, 208);
  ctx.quadraticCurveTo(408, 238, 390, 276);
  ctx.quadraticCurveTo(370, 308, 334, 343);
  ctx.quadraticCurveTo(306, 352, 279, 341);
  ctx.closePath();
  ctx.fill();

  // Rim-light stroke along the rear of the neck.
  ctx.save();
  ctx.globalAlpha = 0.38;
  ctx.strokeStyle = rim;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(294, 284);
  ctx.quadraticCurveTo(318, 230, 352, 205);
  ctx.stroke();
  ctx.restore();

  // Head and muzzle.
  ctx.fillStyle = fur;
  ctx.strokeStyle = fur;
  ctx.beginPath();
  ctx.ellipse(384, 219, 44, 29, 0.34, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(419, 242, 29, 18, 0.3, 0, TAU);
  ctx.fill();

  // Ear.
  ctx.beginPath();
  ctx.moveTo(349, 204);
  ctx.quadraticCurveTo(332, 172, 324, 160);
  ctx.quadraticCurveTo(348, 170, 371, 195);
  ctx.closePath();
  ctx.fill();

  // Eye glint and nose.
  ctx.fillStyle = 'rgba(255, 225, 170, 0.92)';
  ctx.beginPath();
  ctx.ellipse(386, 213, 3.2, 2.7, 0.3, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#140e12';
  ctx.beginPath();
  ctx.ellipse(443, 245, 5.2, 4.1, 0.2, 0, TAU);
  ctx.fill();

  // Antlers: slender warm-gold ivory branches, with the characteristic curve.
  ctx.strokeStyle = '#cbb28b';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.shadowColor = 'rgba(255, 210, 140, 0.25)';
  ctx.shadowBlur = 7;
  const antler = (points, widths) => {
    ctx.lineWidth = widths[0];
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i += 1) {
      const [px, py] = points[i - 1];
      const [x, y] = points[i];
      ctx.quadraticCurveTo(px + (x - px) * 0.45 - 4, py + (y - py) * 0.45, x, y);
      if (widths[i] && i < points.length - 1) {
        ctx.lineWidth = widths[i];
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x, y);
      }
    }
    ctx.stroke();
  };
  // Near antler.
  antler([[365, 197], [340, 158], [322, 118], [310, 82]], [9, 8, 6, 4]);
  antler([[345, 166], [326, 158], [303, 148], [289, 137]], [7, 6, 4, 2]);
  antler([[333, 146], [348, 122], [354, 103]], [6, 4, 2]);
  antler([[321, 120], [300, 106], [289, 92]], [5, 4, 2]);
  // Far antler, slightly offset and cooler.
  ctx.strokeStyle = '#b59b7d';
  antler([[389, 196], [397, 156], [412, 116], [430, 83]], [8, 7, 5, 3]);
  antler([[397, 161], [418, 146], [438, 131]], [6, 4, 2]);
  antler([[410, 122], [396, 101], [389, 82]], [5, 4, 2]);
  antler([[423, 106], [444, 100], [457, 88]], [4, 3, 1.8]);
  ctx.shadowBlur = 0;

  // Small red ribbon collar with a brass bell: a quiet Christmas accent.
  ctx.strokeStyle = '#8f2835';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(326, 253);
  ctx.quadraticCurveTo(354, 279, 381, 283);
  ctx.stroke();
  ctx.fillStyle = '#f4cc7a';
  ctx.beginPath();
  ctx.arc(354, 274, 9.5, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#9a6b2e';
  ctx.beginPath();
  ctx.arc(354, 274, 2.2, 0, TAU);
  ctx.fill();

  return canvas;
}

function createReindeer({ x = 0, y = 0, z = 0, scale = 1, flip = false }) {
  const canvas = makeReindeerTexture();
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  const material = new THREE.MeshBasicMaterial({
    map: texture,
    transparent: true,
    alphaTest: 0.12,
    depthWrite: false,
    fog: false,
    toneMapped: true,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(3.05, 3.05), material);
  mesh.position.set(x, y + 1.42 * scale, z);
  mesh.scale.set(scale * (flip ? -1 : 1), scale, 1);
  mesh.rotation.y = flip ? 0.12 : -0.1;
  mesh.renderOrder = 4;
  mesh.name = 'reindeer';
  return mesh;
}

export function addHolidayLife(parent) {
  const left = createReindeer({ x: -4.95, y: 0, z: -1.45, scale: 0.88, flip: false });
  const right = createReindeer({ x: 5.05, y: 0, z: -0.65, scale: 0.92, flip: true });
  parent.add(left, right);
  return { group: parent, reindeer: [left, right] };
}
