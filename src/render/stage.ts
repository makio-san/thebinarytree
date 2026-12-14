/**
 * Renderer, camera, lights, backdrop, and the boundary of the ball.
 *
 * The ball itself never moves or rotates: navigation happens by transforming the
 * node positions with a hyperbolic isometry, not by turning the object. The
 * camera orbits purely so you can look at the 3D structure from another side,
 * and dollies all the way inside the ball so you can fly through the tree.
 */

import {
  AmbientLight,
  BufferGeometry,
  Color,
  DirectionalLight,
  Float32BufferAttribute,
  FogExp2,
  Group,
  LineBasicMaterial,
  LineLoop,
  Mesh,
  MeshBasicMaterial,
  PMREMGenerator,
  PerspectiveCamera,
  Scene,
  SphereGeometry,
  Vector2,
  Vector3,
  WebGLRenderTarget,
  WebGLRenderer,
} from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { Starfield, type StarfieldOptions } from './starfield'
import type { Theme } from './theme'

/**
 * Blur of the studio environment, in radians, and the cube size it is
 * rendered at. three.js blurs with at most 20 samples of three standard
 * deviations each side; at its default 256 cube this blur would ask for 30,
 * clip, and log a warning on every load. A 128 cube keeps the same blur
 * within 15 samples, and the blurred reflections lose nothing at that size.
 */
export const ENVIRONMENT_BLUR = 0.06
export const ENVIRONMENT_SIZE = 128

const RIM_SEGMENTS = 128

export interface StageOptions {
  /**
   * Closest the camera may get to the centre. Below 1 the camera is inside the
   * ball, which is the point: at 0.4 a centred node fills a third of the screen
   * and its neighbours are still in frame.
   */
  minDistance: number
  maxDistance: number
  distance: number
  /**
   * Bloom pass. Expensive on weak GPUs, so it defaults off for coarse pointers
   * and small viewports; the additive glow layer carries the look without it.
   */
  bloom: boolean
  bloomStrength: number
  bloomRadius: number
  bloomThreshold: number
  /** Star backdrop. Disabled automatically on the light theme. */
  stars: boolean | Partial<StarfieldOptions>
  /** Cap on device pixel ratio. Lower is faster on dense phone screens. */
  maxPixelRatio: number
}

const coarsePointer = (): boolean =>
  typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches

export const defaultStageOptions: StageOptions = {
  minDistance: 0.38,
  maxDistance: 7,
  // Close enough that the populated part of the ball fills the frame. The
  // outermost levels crowd the rim, so framing the whole unit sphere wastes
  // most of the viewport on empty space.
  distance: 2.6,
  bloom: !coarsePointer(),
  // Tuned against the filaments: a low threshold blooms their whole surface
  // into a white mass instead of just the spikes travelling through them.
  bloomStrength: 0.2,
  bloomRadius: 0.55,
  bloomThreshold: 0.8,
  stars: true,
  maxPixelRatio: 2,
}

/** Time constant of the zoom glide, in seconds. Most of a move is done in twice this. */
const ZOOM_TIME = 0.075

export class Stage {
  readonly renderer: WebGLRenderer
  readonly scene = new Scene()
  readonly camera: PerspectiveCamera
  readonly world = new Group()
  readonly canvas: HTMLCanvasElement
  readonly starfield: Starfield | null

  /** Camera orbit, spherical around the origin. */
  yaw = 0.35
  pitch = 0.22
  distance: number

  private readonly shell: Mesh
  private readonly rim: LineLoop
  private readonly ambient: AmbientLight
  private readonly key: DirectionalLight
  private readonly fill: DirectionalLight
  private readonly rimLight: DirectionalLight
  private readonly environmentTarget: WebGLRenderTarget
  private readonly options: StageOptions
  private composer: EffectComposer | null = null
  private bloomPass: UnrealBloomPass | null = null
  private theme: Theme
  private targetDistance: number
  private width = 1
  private height = 1
  private focusOffsetX = 0
  private focusOffsetY = 0
  /** Share of the device's pixel density the scene is drawn at. See setQuality. */
  private resolution = 1
  private bloomWanted = true

  constructor(container: HTMLElement, theme: Theme, options: Partial<StageOptions> = {}) {
    this.options = { ...defaultStageOptions, ...options }
    this.theme = theme
    this.distance = this.options.distance
    this.targetDistance = this.distance

    this.renderer = new WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    })
    this.renderer.setPixelRatio(this.pixelRatio())
    this.canvas = this.renderer.domElement
    this.canvas.className = 'bt-canvas'
    container.appendChild(this.canvas)

    // A near plane this close is what lets the camera sit inside the ball
    // without clipping the node it is looking at.
    this.camera = new PerspectiveCamera(42, 1, 0.004, 200)
    this.scene.add(this.world)

    if (this.options.stars) {
      const starOptions = typeof this.options.stars === 'object' ? this.options.stars : {}
      this.starfield = new Starfield(starOptions)
      this.scene.add(this.starfield.group)
    } else {
      this.starfield = null
    }

    // A faint inward facing shell reads as glass and gives the eye a horizon.
    this.shell = new Mesh(
      new SphereGeometry(1, 64, 48),
      new MeshBasicMaterial({ transparent: true, opacity: 0.05, depthWrite: false }),
    )
    this.shell.renderOrder = -2
    this.world.add(this.shell)

    // The ball's silhouette: a unit circle kept perpendicular to the view.
    const rimPositions: number[] = []
    for (let i = 0; i < RIM_SEGMENTS; i++) {
      const a = (i / RIM_SEGMENTS) * Math.PI * 2
      rimPositions.push(Math.cos(a), Math.sin(a), 0)
    }
    const rimGeometry = new BufferGeometry()
    rimGeometry.setAttribute('position', new Float32BufferAttribute(rimPositions, 3))
    this.rim = new LineLoop(
      rimGeometry,
      new LineBasicMaterial({ transparent: true, opacity: 0.35, depthWrite: false }),
    )
    this.rim.renderOrder = -1
    this.world.add(this.rim)

    // Three lights, and the ambient is deliberately low. A high ambient term
    // lights every sphere evenly, which removes the terminator - the boundary
    // between the lit and unlit side - and a sphere without a terminator reads
    // as a flat disc of colour. The rim light behind picks out the silhouette so
    // a dark node still separates from a dark background.
    this.ambient = new AmbientLight(0xffffff, 0.34)
    this.key = new DirectionalLight(0xffffff, 2.1)
    this.key.position.set(2, 3, 4)
    this.fill = new DirectionalLight(0x93b0ff, 0.62)
    this.fill.position.set(-3, -1.5, -2)
    this.rimLight = new DirectionalLight(0xdce8ff, 1.25)
    this.rimLight.position.set(-1.2, 1.6, -3.4)
    this.scene.add(this.ambient, this.key, this.fill, this.rimLight)

    // Something for the glossy surfaces to reflect. Punctual lights give a
    // highlight and nothing else, which is why a sphere lit only by them looks
    // like plastic: real wet tissue picks up the whole room, softly. A small
    // studio environment, blurred and kept low, supplies that without adding a
    // visible background.
    const pmrem = new PMREMGenerator(this.renderer)
    const room = new RoomEnvironment()
    this.environmentTarget = pmrem.fromScene(room, ENVIRONMENT_BLUR, 0.1, 100, {
      size: ENVIRONMENT_SIZE,
    })
    this.scene.environment = this.environmentTarget.texture
    this.scene.environmentIntensity = 0.12
    room.dispose()
    pmrem.dispose()

    if (this.options.bloom) this.setupComposer()

    this.applyTheme(theme)
    this.updateCamera()
  }

  private setupComposer(): void {
    const composer = new EffectComposer(this.renderer)
    composer.addPass(new RenderPass(this.scene, this.camera))
    const bloom = new UnrealBloomPass(
      new Vector2(this.width, this.height),
      this.options.bloomStrength,
      this.options.bloomRadius,
      this.options.bloomThreshold,
    )
    composer.addPass(bloom)
    composer.addPass(new OutputPass())
    this.composer = composer
    this.bloomPass = bloom
  }

  applyTheme(theme: Theme): void {
    this.theme = theme
    const bg = new Color(theme.background)
    this.scene.background = bg
    // Exponential fog rather than linear: with the camera able to sit inside the
    // ball, a linear near/far pair either clips the foreground or flattens the
    // distance. Density is retuned per zoom in updateCamera.
    this.scene.fog = new FogExp2(theme.background, 0.24)
    ;(this.shell.material as MeshBasicMaterial).color = new Color(theme.boundary)
    ;(this.rim.material as LineBasicMaterial).color = new Color(theme.boundary)
    ;(this.shell.material as MeshBasicMaterial).opacity = theme.allowStars ? 0.05 : 0.12
    this.renderer.setClearColor(bg, 1)
    // Stars are a dark-ground device, and bloom on a light ground can only push
    // already-bright pixels to white. Both are theme facts, not options.
    this.starfield?.setVisible(theme.allowStars)
    if (this.bloomPass) this.bloomPass.enabled = theme.allowBloom && this.bloomWanted
    this.updateCamera()
  }

  /** Pixels drawn per CSS pixel: the device's density, capped, times the quality. */
  private pixelRatio(): number {
    const device = Math.min(globalThis.devicePixelRatio ?? 1, this.options.maxPixelRatio)
    // Never below one drawn pixel per CSS pixel: under that the picture is not
    // merely softer, the filaments break up.
    return Math.max(Math.min(1, device), device * this.resolution)
  }

  /**
   * Trade sharpness for speed, for a machine that cannot keep up.
   *
   * The cost of a frame is very nearly the number of pixels drawn, and on a
   * dense screen that number is four times what the same window would be on an
   * ordinary one. `resolution` is the share of the screen's density to draw at;
   * the browser scales the result back up. Bloom is a second full pass over
   * those pixels and can be dropped separately.
   */
  setQuality(resolution: number, bloom: boolean): void {
    this.resolution = Math.max(0.3, Math.min(1, resolution))
    this.bloomWanted = bloom
    if (this.bloomPass) this.bloomPass.enabled = this.theme.allowBloom && bloom
    this.resize(this.width, this.height)
  }

  get quality(): { resolution: number; bloom: boolean; pixelRatio: number } {
    return {
      resolution: this.resolution,
      bloom: this.bloomPass?.enabled ?? false,
      pixelRatio: this.renderer.getPixelRatio(),
    }
  }

  get currentTheme(): Theme {
    return this.theme
  }

  get bloomEnabled(): boolean {
    return this.composer !== null
  }

  resize(width: number, height: number): void {
    this.width = Math.max(1, width)
    this.height = Math.max(1, height)
    const ratio = this.pixelRatio()
    if (ratio !== this.renderer.getPixelRatio()) {
      this.renderer.setPixelRatio(ratio)
      this.composer?.setPixelRatio(ratio)
    }
    this.renderer.setSize(this.width, this.height, false)
    this.camera.aspect = this.width / this.height
    // Pull back on narrow viewports so the ball still fits.
    this.camera.fov = this.camera.aspect < 0.85 ? 56 : 42
    this.applyFocusOffset()
    this.composer?.setSize(this.width, this.height)
    this.bloomPass?.setSize(this.width, this.height)
  }

  /**
   * Shift the whole scene on screen without moving the camera. Positive `y`
   * moves it up, positive `x` moves it left.
   *
   * Needed because a bottom sheet covers the lower half of a phone, and a detail
   * card covers the right of a desktop window - which is exactly where the
   * centre of the ball is, so the node you just picked flies to a point you
   * cannot see. Done with the projection's view offset rather than by moving the
   * camera, so the geometric centre of the ball stays the centre of the ball:
   * navigation still brings a node to the origin, the origin is simply drawn
   * somewhere else. `project()` picks the change up for free, because it goes
   * through the same projection matrix.
   */
  setFocusOffset(x: number, y: number): void {
    const nextX = Math.max(-this.width * 0.42, Math.min(this.width * 0.42, x))
    const nextY = Math.max(-this.height * 0.42, Math.min(this.height * 0.42, y))
    if (Math.abs(nextX - this.focusOffsetX) < 0.5 && Math.abs(nextY - this.focusOffsetY) < 0.5) {
      return
    }
    this.focusOffsetX = nextX
    this.focusOffsetY = nextY
    this.applyFocusOffset()
  }

  private applyFocusOffset(): void {
    if (Math.abs(this.focusOffsetX) > 0.5 || Math.abs(this.focusOffsetY) > 0.5) {
      this.camera.setViewOffset(
        this.width,
        this.height,
        this.focusOffsetX,
        this.focusOffsetY,
        this.width,
        this.height,
      )
    } else {
      this.camera.clearViewOffset()
    }
    this.camera.updateProjectionMatrix()
  }

  get size(): { width: number; height: number } {
    return { width: this.width, height: this.height }
  }

  orbit(deltaYaw: number, deltaPitch: number): void {
    this.yaw += deltaYaw
    this.pitch = Math.max(-1.45, Math.min(1.45, this.pitch + deltaPitch))
    this.updateCamera()
  }

  /**
   * Move the camera in or out by a factor of its distance.
   *
   * By default this only moves the target, and `tick` glides the camera to it.
   * That is what makes a wheel feel like a lens rather than a ratchet: every
   * notch lands at once as intent, and the picture follows in a fraction of a
   * second without stepping. `immediate` is for a pinch, where the picture has
   * to stay under the fingers with no lag at all.
   */
  dolly(factor: number, immediate = false): void {
    this.targetDistance = Math.max(
      this.options.minDistance,
      Math.min(this.options.maxDistance, this.targetDistance * factor),
    )
    if (immediate) {
      this.distance = this.targetDistance
      this.updateCamera()
    }
  }

  /**
   * Glide toward the zoom target. Returns true while the camera is still moving.
   *
   * Eased in the logarithm of the distance, so the motion is the same speed on
   * screen at every zoom level, and with an exponential approach, so it starts
   * at full speed and settles without a bounce. The rate is independent of the
   * frame rate.
   */
  tick(seconds: number): boolean {
    if (this.distance === this.targetDistance) return false
    const gap = Math.log(this.targetDistance / this.distance)
    if (Math.abs(gap) < 0.0015) {
      this.distance = this.targetDistance
    } else {
      this.distance *= Math.exp(gap * (1 - Math.exp(-seconds / ZOOM_TIME)))
    }
    this.updateCamera()
    return true
  }

  /** 0 far out, 1 pressed right up against the centre. Drives label detail. */
  get zoom(): number {
    const { minDistance, maxDistance } = this.options
    const t = (maxDistance - this.distance) / (maxDistance - minDistance)
    return Math.max(0, Math.min(1, t))
  }

  updateCamera(): void {
    const cp = Math.cos(this.pitch)
    this.camera.position.set(
      this.distance * cp * Math.sin(this.yaw),
      this.distance * Math.sin(this.pitch),
      this.distance * cp * Math.cos(this.yaw),
    )
    this.camera.lookAt(0, 0, 0)
    this.camera.updateMatrixWorld()
    // Keep the silhouette circle square to the eye.
    this.rim.quaternion.copy(this.camera.quaternion)
    // Fog density tracks the inverse of the viewing distance, so the depth cue
    // stays the same strength relative to what is on screen. A fixed density
    // either fogs out the whole ball when you pull back or does nothing once you
    // are inside it. The starfield opts out of fog entirely; at a radius of 26
    // any usable density would erase it.
    // Kept deliberately gentle. The links already fade by their own hyperbolic
    // law (the 1 - |p|^2 term), so fog is only here to separate front from back;
    // stacking a strong camera-depth fade on top of that erases the web.
    const fog = this.scene.fog as FogExp2 | null
    if (fog) fog.density = 0.3 / Math.max(0.45, this.distance)
    // The rim is a useful frame from outside and clutter from inside.
    const inside = this.distance < 1.05
    this.rim.visible = !inside
    this.shell.visible = !inside
  }

  /** Project a ball point to CSS pixel coordinates inside the container. */
  project(point: Vector3, out = { x: 0, y: 0, depth: 0 }): { x: number; y: number; depth: number } {
    const p = point.clone().project(this.camera)
    out.x = (p.x * 0.5 + 0.5) * this.width
    out.y = (-p.y * 0.5 + 0.5) * this.height
    out.depth = p.z
    return out
  }

  render(): void {
    // The composer exists for the bloom. Once a machine has had to give bloom
    // up, going through the composer would still cost two extra passes over
    // every pixel, which is the very thing it could not afford. A theme that
    // merely switches bloom off keeps the composer, because translucent things
    // blend a little differently without it and the picture should not change
    // with the theme's bloom flag alone.
    if (this.composer && this.bloomWanted) this.composer.render()
    else this.renderer.render(this.scene, this.camera)
  }

  dispose(): void {
    this.shell.geometry.dispose()
    ;(this.shell.material as MeshBasicMaterial).dispose()
    this.rim.geometry.dispose()
    ;(this.rim.material as LineBasicMaterial).dispose()
    this.starfield?.dispose()
    this.composer?.dispose()
    this.environmentTarget.dispose()
    this.renderer.dispose()
    this.canvas.remove()
  }
}
