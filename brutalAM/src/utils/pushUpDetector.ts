/**
 * Push-Up Detection Engine
 * 
 * Uses the device accelerometer to detect push-up motion patterns.
 * The algorithm looks for a characteristic "down-then-up" Z-axis signature
 * combined with a magnitude threshold to filter out non-push-up movements.
 *
 * For camera-based detection (premium feature), a companion CV module
 * can be swapped in using expo-camera + TensorFlow.js pose estimation.
 */

export type RepCallback = (count: number) => void;
export type StateCallback = (isDown: boolean) => void;

interface SensorReading {
  x: number;
  y: number;
  z: number;
}

export class PushUpDetector {
  private repCount = 0;
  private isDown = false;
  private lastPeak = 0;
  private readings: number[] = [];
  private onRep: RepCallback;
  private onStateChange: StateCallback;

  // Tuning constants
  private readonly DOWN_THRESHOLD = -3.5;   // Z-accel when lowering
  private readonly UP_THRESHOLD = 1.2;       // Z-accel when pushing up
  private readonly MIN_REP_INTERVAL_MS = 600; // debounce
  private readonly WINDOW_SIZE = 5;           // smoothing window

  constructor(onRep: RepCallback, onStateChange: StateCallback) {
    this.onRep = onRep;
    this.onStateChange = onStateChange;
  }

  feed(reading: SensorReading) {
    // Smooth Z with rolling average
    this.readings.push(reading.z);
    if (this.readings.length > this.WINDOW_SIZE) this.readings.shift();
    const smoothZ = this.readings.reduce((a, b) => a + b, 0) / this.readings.length;

    const now = Date.now();
    const magnitude = Math.sqrt(reading.x ** 2 + reading.y ** 2 + reading.z ** 2);

    // Must be roughly in push-up plane (phone on floor, face up)
    if (magnitude < 7 || magnitude > 14) return;

    if (!this.isDown && smoothZ < this.DOWN_THRESHOLD) {
      this.isDown = true;
      this.onStateChange(true);
    } else if (this.isDown && smoothZ > this.UP_THRESHOLD) {
      if (now - this.lastPeak > this.MIN_REP_INTERVAL_MS) {
        this.isDown = false;
        this.repCount += 1;
        this.lastPeak = now;
        this.onRep(this.repCount);
        this.onStateChange(false);
      }
    }
  }

  getCount() {
    return this.repCount;
  }

  reset() {
    this.repCount = 0;
    this.isDown = false;
    this.readings = [];
    this.lastPeak = 0;
  }
}

/**
 * Camera-based detection placeholder.
 * Replace PushUpDetector with CameraPushUpDetector for CV-powered counting.
 * Uses expo-camera frames + a lightweight MoveNet pose model via TFJS.
 */
export class CameraPushUpDetector {
  private repCount = 0;
  private previousHipY: number | null = null;
  private isDown = false;
  private onRep: RepCallback;
  private onStateChange: StateCallback;

  private readonly DOWN_DROP_PX = 40;
  private readonly UP_RISE_PX = 35;

  constructor(onRep: RepCallback, onStateChange: StateCallback) {
    this.onRep = onRep;
    this.onStateChange = onStateChange;
  }

  /**
   * Call this with the estimated hip Y position from your pose model.
   * Lower Y = body going down (camera is on floor looking up).
   */
  feedHipPosition(hipY: number) {
    if (this.previousHipY === null) {
      this.previousHipY = hipY;
      return;
    }

    const delta = hipY - this.previousHipY;

    if (!this.isDown && delta > this.DOWN_DROP_PX) {
      this.isDown = true;
      this.onStateChange(true);
    } else if (this.isDown && delta < -this.UP_RISE_PX) {
      this.isDown = false;
      this.repCount += 1;
      this.onRep(this.repCount);
      this.onStateChange(false);
    }

    this.previousHipY = hipY;
  }

  getCount() { return this.repCount; }
  reset() { this.repCount = 0; this.previousHipY = null; this.isDown = false; }
}
