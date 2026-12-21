/** MIDI ノート番号を A4 = 440 Hz の周波数に変換する。 */
export const midiToHz = (midi: number): number => 440 * 2 ** ((midi - 69) / 12)
