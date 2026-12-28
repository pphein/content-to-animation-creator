// Makes the JPEG of each video frame. On the page itself Chrome waits for a quiet
// moment before it does this, up to a second for every frame. A worker never waits.
let canvas;

onmessage = async ({ data: image }) => {
  try {
    if (canvas?.width !== image.width || canvas.height !== image.height) canvas = new OffscreenCanvas(image.width, image.height);
    canvas.getContext('2d', { alpha: false }).drawImage(image, 0, 0);
    image.close();
    postMessage({ blob: await canvas.convertToBlob({ type: 'image/jpeg', quality: 0.95 }) });
  } catch (e) { postMessage({ error: e.message }); }
};
