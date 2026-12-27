// Brings the sound to the usual loudness for phones (-14 LUFS), like ffmpeg does
// in the desktop version: one steady gain, then a limiter for the peaks.
const TARGET = -14;
const PEAK = 0.84;

// Integrated loudness after ITU-R BS.1770. The filters are for 48000 Hz.
export async function loudness(buffer) {
  const { length, sampleRate, numberOfChannels } = buffer;
  const off = new OfflineAudioContext(numberOfChannels, length, sampleRate);
  const source = off.createBufferSource();
  source.buffer = buffer;
  source.connect(off.createIIRFilter([1.53512485958697, -2.69169618940638, 1.19839281085285], [1, -1.69065929318241, 0.73248077421585]))
    .connect(off.createIIRFilter([1, -2, 1], [1, -1.99004745483398, 0.99007225036621]))
    .connect(off.destination);
  source.start();
  const heard = await off.startRendering();
  const step = Math.round(sampleRate / 10);
  const tenths = new Float64Array(Math.floor(length / step)); // energy of every 0.1 s
  for (let c = 0; c < numberOfChannels; c++) {
    const data = heard.getChannelData(c);
    for (let i = 0; i < tenths.length; i++) for (let k = i * step; k < (i + 1) * step; k++) tenths[i] += data[k] * data[k];
  }
  const blocks = [];
  for (let i = 0; i + 4 <= tenths.length; i++) blocks.push((tenths[i] + tenths[i + 1] + tenths[i + 2] + tenths[i + 3]) / (4 * step));
  const lufs = (energy) => -0.691 + 10 * Math.log10(energy);
  const mean = (list) => list.reduce((a, b) => a + b, 0) / list.length;
  const loud = blocks.filter((e) => lufs(e) > -70);
  if (!loud.length) return -Infinity;
  const gate = lufs(mean(loud)) - 10;
  return lufs(mean(loud.filter((e) => lufs(e) > gate)));
}

// Changes `buffer` itself.
export async function level(buffer) {
  const now = await loudness(buffer);
  if (now < -60) return buffer;
  const gain = 10 ** (Math.max(-20, Math.min(20, TARGET - now)) / 20);
  const channels = Array.from({ length: buffer.numberOfChannels }, (_, c) => buffer.getChannelData(c));
  const n = buffer.length;
  const turn = new Float32Array(n);
  // Down within 5 ms before a peak, back up in 50 ms after it.
  const up = 1 / (0.05 * buffer.sampleRate);
  const down = 1 / (0.005 * buffer.sampleRate);
  for (let i = 0, g = 1; i < n; i++) {
    let peak = 0;
    for (const data of channels) peak = Math.max(peak, Math.abs(data[i]));
    g = Math.min(1, g + up, peak * gain > PEAK ? PEAK / (peak * gain) : 1);
    turn[i] = g;
  }
  for (let i = n - 2; i >= 0; i--) turn[i] = Math.min(turn[i], turn[i + 1] + down);
  for (const data of channels) for (let i = 0; i < n; i++) data[i] *= gain * turn[i];
  return buffer;
}
