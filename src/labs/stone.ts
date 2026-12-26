import {
  BoxGeometry,
  BufferGeometry,
  Color,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  OrthographicCamera,
  PCFShadowMap,
  Scene,
  Shape,
  Vector3,
  WebGLRenderer,
} from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

/** A cutaway for observing masonry. Each wedge is a separate solid. */
export function mountBridge(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: true })
  if (!gl) throw Error('WebGL unavailable')
  const renderer = new WebGLRenderer({ canvas, context: gl, antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = PCFShadowMap
  const scene = new Scene()
  const camera = new OrthographicCamera(-8, 8, 5, -5, 0.1, 100)
  camera.position.set(8, 9.6, 17)
  const controls = new OrbitControls(camera, canvas)
  controls.target.set(0, 2.95, 0)
  controls.enablePan = false
  controls.minZoom = 0.65
  controls.maxZoom = 2.5
  controls.minPolarAngle = 0.22
  controls.maxPolarAngle = Math.PI / 2
  controls.update()
  scene.add(new HemisphereLight(0xfffcef, 0xb6c5c5, 1.8))
  const sun = new DirectionalLight(0xffe5b8, 2.15)
  sun.position.set(-5, 11, 7)
  sun.castShadow = true
  sun.shadow.mapSize.set(1024, 1024)
  Object.assign(sun.shadow.camera, { top: 10, bottom: -10, left: -11, right: 11, near: 0.5, far: 37 })
  sun.shadow.normalBias = 0.018
  scene.add(sun)
  const bridge = new Group()
  scene.add(bridge)
  const mats = new Map<string, MeshStandardMaterial>()
  const geometries = new Set<BufferGeometry>()
  const parts: { mesh: Mesh; origin: Vector3; offset: Vector3 }[] = []
  const stones = ['#c99259', '#ddb078', '#dbab76', '#e1b980', '#ddaa69', '#ecc895', '#d7a773']
  const ashlar = (i: number) => stones[Math.abs(i) % stones.length]
  function material(colour: string) {
    if (!mats.has(colour))
      mats.set(colour, new MeshStandardMaterial({ color: new Color(colour), roughness: 0.86 }))
    return mats.get(colour)!
  }
  function part(
    geo: BufferGeometry,
    colour: string,
    x: number,
    y: number,
    z: number,
    offset = new Vector3(),
  ) {
    geometries.add(geo)
    const mesh = new Mesh(geo, material(colour))
    mesh.position.set(x, y, z)
    mesh.castShadow = true
    mesh.receiveShadow = true
    bridge.add(mesh)
    if (offset.lengthSq()) parts.push({ mesh, origin: mesh.position.clone(), offset })
    return mesh
  }
  const cube = new BoxGeometry(1, 1, 1)
  function block(
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
    col: string,
    lift = 0,
  ) {
    const m = part(cube, col, x, y, z, new Vector3(0, lift, 0))
    m.scale.set(w, h, d)
    return m
  }
  block(13.5, 0.36, 5.3, 0, -0.24, 0, '#856545')
  block(13.46, 0.13, 5.26, 0, -0.034, 0, '#367984')
  for (let i = 0; i < 28; i++) {
    const x = Math.sin(64 * i) * 5.7,
      z = (1.08 + ((i * 71) % 28) * 0.05) * (i % 2 ? 1 : -1)
    const ripple = block(0.028, 0.012, 0.22 + (i % 4) * 0.13, x, 0.037, z, i % 3 ? '#72ada7' : '#a1c8b7')
    ripple.castShadow = false
  }
  function tier(
    n: number,
    span: number,
    base: number,
    spring: number,
    width: number,
    depth: number,
    lift: number,
  ) {
    const r = (span - width) / 2,
      R = span / 2,
      top = spring + R + 0.13,
      segments = n === 3 ? 15 : 11
    for (let i = 0; i <= n; i++) {
      const x = (i - n / 2) * span,
        rows = n === 3 ? 5 : 3,
        step = (spring - base) / rows
      for (let j = 0; j < rows; j++)
        block(
          width + (j === 0 ? 0.13 : 0),
          step - 0.014,
          depth + 0.02,
          x,
          base + step * (j + 0.5),
          0,
          ashlar(i + j * 2),
          lift + j * 0.025,
        )
      block(width + 0.14, 0.13, depth + 0.16, x, spring - 0.09, 0, '#bd864c', lift + 0.12)
      if (i === n) continue
      const centre = x + span / 2
      for (let j = 0; j < segments; j++) {
        const a = (j * Math.PI) / segments + 0.004,
          b = ((j + 1) * Math.PI) / segments - 0.004,
          angle = (a + b) / 2
        const wedge = new Shape()
        wedge.moveTo(r * Math.cos(a), r * Math.sin(a))
        wedge.lineTo(R * Math.cos(a), R * Math.sin(a))
        wedge.absarc(0, 0, R, a, b, false)
        wedge.lineTo(r * Math.cos(b), r * Math.sin(b))
        wedge.absarc(0, 0, r, b, a, true)
        wedge.closePath()
        const key = j === Math.floor(segments / 2)
        const geo = new ExtrudeGeometry(wedge, {
          depth: depth + (key ? 0.1 : 0),
          bevelEnabled: false,
          curveSegments: 16,
        })
        part(
          geo,
          key ? '#ae4f28' : ashlar(j * 2 + i),
          centre,
          spring,
          -depth / 2 - (key ? 0.05 : 0),
          new Vector3(Math.cos(angle) * 0.25, lift + 0.26 + Math.sin(angle) * 0.34, key ? 0.9 : 0.09),
        )
      }
      const fill = new Shape()
      fill.moveTo(-R, top - spring)
      fill.lineTo(-R, 0)
      fill.absarc(0, 0, R, Math.PI, 0, true)
      fill.lineTo(R, top - spring)
      fill.closePath()
      part(
        new ExtrudeGeometry(fill, { depth: depth - 0.08, bevelEnabled: false, curveSegments: 30 }),
        '#c99257',
        centre,
        spring,
        -depth / 2 + 0.04,
        new Vector3(0, lift + 0.72, -0.3),
      )
    }
    // The end abutments support the outer halves of the spring blocks.
    for (const side of [-1, 1])
      block(
        width / 2,
        top - spring,
        depth - 0.08,
        side * ((span * n) / 2 + width / 4),
        spring + (top - spring) / 2,
        0,
        '#d5a369',
        lift + 0.72,
      )
    block(span * n + width + 0.16, 0.19, depth + 0.21, 0, top + 0.095, 0, '#e9be88', lift + 0.77)
    return top + 0.19
  }
  const mid = tier(3, 3.72, 0.04, 1.97, 0.7, 1.29, 0)
  const deck = tier(6, 1.86, mid, mid + 0.66, 0.42, 0.96, 0.95)
  for (const side of [-1, 1]) block(11.64, 0.42, 0.155, 0, deck + 0.2, 0.494 * side, '#c28f5a', 1.96)
  block(11.6, 0.21, 0.83, 0, deck + 0.125, 0, '#16778a', 1.98)
  const render = () => renderer.render(scene, camera)
  const resize = () => {
    const width = canvas.clientWidth,
      height = canvas.clientHeight
    if (!width || !height) return
    const aspect = width / height
    const half = Math.max(4.98, 7.85 / aspect)
    Object.assign(camera, { top: half, bottom: -half, left: -half * aspect, right: half * aspect })
    camera.updateProjectionMatrix()
    renderer.setSize(width, height, false)
    render()
  }
  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  controls.addEventListener('change', render)
  resize()
  return {
    position(explode: number, turn: number) {
      for (const { mesh, origin, offset } of parts)
        mesh.position.copy(origin).addScaledVector(offset, explode)
      bridge.rotation.y = (turn * Math.PI) / 8
      bridge.position.y = -0.94 * explode
      render()
    },
    dispose() {
      observer.disconnect()
      controls.removeEventListener('change', render)
      controls.dispose()
      for (const geo of geometries) geo.dispose()
      for (const mat of mats.values()) mat.dispose()
      sun.shadow.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
    },
  }
}
