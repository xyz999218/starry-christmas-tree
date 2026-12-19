/**
 * MediaPipe Tasks Vision (0.10.21) reports handedness from the subject's point
 * of view for unmirrored input: "Right" is the user's own right hand. The
 * camera preview is mirrored for display, but the raw video frames sent to the
 * model are not, so the label maps directly to the user's physical hand.
 *
 * If both hands are visible, keep the most confident right hand; never fall back
 * to the left hand. Returns the 21-landmark array or null.
 */
export function pickRightHand(results) {
  const hands = Array.isArray(results?.landmarks) ? results.landmarks : [];
  const handedness = Array.isArray(results?.handedness)
    ? results.handedness
    : (Array.isArray(results?.handednesses) ? results.handednesses : []);

  let best = null;
  let bestScore = -Infinity;

  for (let i = 0; i < hands.length; i += 1) {
    const categories = Array.isArray(handedness[i]) ? handedness[i] : [];
    for (const category of categories) {
      if (!category || String(category.categoryName || '').toLowerCase() !== 'right') continue;
      const score = Number.isFinite(category.score) ? category.score : 1;
      if (score > bestScore) {
        best = hands[i];
        bestScore = score;
      }
    }
  }

  return best;
}
