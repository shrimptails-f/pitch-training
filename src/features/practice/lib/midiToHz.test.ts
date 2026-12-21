import { describe, expect, it } from 'vitest'
import { midiToHz } from './midiToHz'

describe('midiToHz', () => {
  it('A4 を 440 Hz に変換する', () => {
    expect(midiToHz(69)).toBe(440)
  })

  it('C4 を約 261.63 Hz に変換する', () => {
    expect(midiToHz(60)).toBeCloseTo(261.63, 2)
  })

  it('1 オクターブ上の周波数は 2 倍になる', () => {
    expect(midiToHz(81)).toBe(2 * midiToHz(69))
  })
})
