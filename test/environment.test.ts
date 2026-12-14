import { describe, expect, it } from 'vitest'
import { ENVIRONMENT_BLUR, ENVIRONMENT_SIZE } from '../src/render/stage'

// The sample count three.js PMREMGenerator._blur asks for at the top level
// of a cube rendered at `size`; it warns and clips above 20.
function blurSamples(sigmaRadians: number, size: number): number {
  const pixels = size - 1
  const radiansPerPixel = Math.PI / (2 * pixels)
  return 1 + Math.floor((3 * sigmaRadians) / radiansPerPixel)
}

describe('studio environment', () => {
  it('blurs within the PMREM sample limit, so nothing clips or warns', () => {
    expect(blurSamples(ENVIRONMENT_BLUR, ENVIRONMENT_SIZE)).toBeLessThanOrEqual(20)
  })

  it('would have clipped at the default cube size', () => {
    expect(blurSamples(ENVIRONMENT_BLUR, 256)).toBe(30)
  })
})
