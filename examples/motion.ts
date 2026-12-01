// Likha Design Language — Reference Motion Engine (TypeScript)
// Spring-damped 3D tilt for desktop pointer & mobile gyroscope, plus scroll progress.

export interface TiltVector {
  x: number // -1..1
  y: number // -1..1
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

export function lerp(current: number, target: number, factor: number): number {
  return current + (target - current) * factor
}

export function computeTiltFromPointer(
  clientX: number,
  clientY: number,
  rect: Pick<DOMRect, 'left' | 'top' | 'width' | 'height'>,
): TiltVector {
  if (rect.width <= 0 || rect.height <= 0) return { x: 0, y: 0 }
  return {
    x: clamp(((clientX - rect.left) / rect.width) * 2 - 1, -1, 1),
    y: clamp(((clientY - rect.top) / rect.height) * 2 - 1, -1, 1),
  }
}

export function computeTiltFromOrientation(
  gamma: number | null,
  beta: number | null,
  neutralBeta = 45,
): TiltVector {
  const x = typeof gamma === 'number' && Number.isFinite(gamma) ? clamp(gamma / 30, -1, 1) : 0
  const y = typeof beta === 'number' && Number.isFinite(beta) ? clamp((beta - neutralBeta) / 30, -1, 1) : 0
  return { x, y }
}

export function computeScrollProgress(
  trackTop: number,
  trackHeight: number,
  viewportHeight: number,
): number {
  const scrollable = trackHeight - viewportHeight
  if (scrollable <= 0) return 0
  return clamp(-trackTop / scrollable, 0, 1)
}
