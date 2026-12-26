/*
 * ============================================================
 * নিরাপত্তা নোট (Security Note - lib/canvas/heat-matrix-engine.ts):
 * ১. পিওর HTML5 2D Canvas সূক্ষ্ম ও ঘন মাইক্রো-ডট রেন্ডারিং;
 *    কোনো বাহ্যিক স্ক্রিপ্ট, নেটওয়ার্ক কল বা ইউজার টেক্সট ইনপুট নেই।
 * ২. গ্রিডের সর্বোচ্চ মাপ সীমাবদ্ধ রাখা হয়েছে, যাতে বড় স্ক্রিনেও
 *    মেমোরি বা CPU ওভারলোড না হয়।
 * ============================================================
 */

export type MatrixState = {
  cols: number;
  rows: number;
  dpr: number;
  cells: Float32Array;
  heat: Float32Array;
};

// ছোট ও ঘন মাইক্রো-ডট (২px ডট + ৭px গ্যাপ = ৯px স্টেপ)
const cellSize = 2;
const cellGap = 7;
const stepSize = cellSize + cellGap;

export function createMatrixState(canvas: HTMLCanvasElement, width: number, height: number): MatrixState {
  const safeWidth = Math.min(Math.max(width, 1), 2560);
  const safeHeight = Math.min(Math.max(height, 1), 1440);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = safeWidth * dpr;
  canvas.height = safeHeight * dpr;
  canvas.style.width = `${safeWidth}px`;
  canvas.style.height = `${safeHeight}px`;

  const cols = Math.ceil(safeWidth / stepSize);
  const rows = Math.ceil(safeHeight / stepSize);
  const cells = new Float32Array(cols * rows);
  const heat = new Float32Array(cols * rows);

  for (let i = 0; i < cells.length; i++) {
    cells[i] = 0.08 + Math.random() * 0.2;
    heat[i] = Math.random() < 0.035 ? Math.random() * 0.7 : 0;
  }

  return { cols, rows, dpr, cells, heat };
}

// মাউস হোভার করলে ঘন ডটগুলোতে নরম প্রাইমারি অরেঞ্জ রিপল ছড়িয়ে দেয়
export function igniteAtPoint(state: MatrixState, x: number, y: number) {
  const centerCol = Math.floor(x / stepSize);
  const centerRow = Math.floor(y / stepSize);
  const radius = 5;

  for (let dx = -radius; dx <= radius; dx++) {
    for (let dy = -radius; dy <= radius; dy++) {
      const col = centerCol + dx;
      const row = centerRow + dy;
      if (col < 0 || row < 0 || col >= state.cols || row >= state.rows) continue;
      const dist = Math.hypot(dx, dy);
      if (dist <= radius) {
        const idx = col * state.rows + row;
        state.heat[idx] = Math.min(1, state.heat[idx] + (1 - dist / (radius + 0.5)) * 0.75);
      }
    }
  }
}

// শুধু প্রাইমারি #FF4D00 এবং হালকা গ্রে (লাইট) / সাদা (ডার্ক) ডট আঁকে
export function stepAndDrawMatrix(
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  state: MatrixState,
  deltaSec: number,
  isDark: boolean
) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const neutralRgb = isDark ? "255, 255, 255" : "130, 130, 130";
  const pxSize = cellSize * state.dpr;

  for (let c = 0; c < state.cols; c++) {
    for (let r = 0; r < state.rows; r++) {
      const idx = c * state.rows + r;
      if (Math.random() < 1.8 * deltaSec) {
        state.cells[idx] = 0.08 + Math.random() * 0.22;
        if (Math.random() < 0.06) state.heat[idx] = Math.random() * 0.85;
      }
      state.heat[idx] = Math.max(0, state.heat[idx] - deltaSec * 0.8);

      const h = state.heat[idx];
      ctx.fillStyle =
        h > 0.05
          ? `rgba(255, 77, 0, ${(0.22 + h * 0.75).toFixed(2)})`
          : `rgba(${neutralRgb}, ${state.cells[idx].toFixed(2)})`;

      ctx.fillRect(c * stepSize * state.dpr, r * stepSize * state.dpr, pxSize, pxSize);
    }
  }
}
