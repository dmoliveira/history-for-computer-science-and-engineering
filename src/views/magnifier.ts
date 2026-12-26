export interface Position {
  x: number
  y: number
  zoom: number
}
export type Size = { width: number; height: number }
export const whole: Position = { x: 0.5, y: 0.5, zoom: 1 }
export const bounded = (x: number, low: number, high: number) => Math.max(low, Math.min(x, high))

// Coordinates are fractions of the source image. Centre axes that fit and
// stop at the edge on axes with more content than the viewing window.
export function place(photo: Size, frame: Size, position: Position) {
  const ratio = Math.min(frame.width / photo.width, frame.height / photo.height) * position.zoom
  const width = photo.width * ratio,
    height = photo.height * ratio
  const axis = (centre: number, extent: number, window: number) =>
    extent <= window ? (window - extent) / 2 : bounded(window / 2 - extent * centre, window - extent, 0)
  const left = axis(position.x, width, frame.width)
  const top = axis(position.y, height, frame.height)
  return { width, height, left, top }
}

export function shift(photo: Size, frame: Size, position: Position, dx: number, dy: number): Position {
  const { width, height, left, top } = place(photo, frame, position)
  const next = place(photo, frame, {
    zoom: position.zoom,
    x: (frame.width / 2 - left - dx) / width,
    y: (frame.height / 2 - top - dy) / height,
  })
  return {
    zoom: position.zoom,
    x: (frame.width / 2 - next.left) / width,
    y: (frame.height / 2 - next.top) / height,
  }
}
