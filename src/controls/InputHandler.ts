/**
 * Input Handler - Translates browser events into view state changes
 *
 * "Event handling. Because apparently you monkeys can't click things properly."
 * - Skippy the Magnificent
 */

import { InputCallbacks } from './InputCallbacks';
import { ViewState } from './ViewState';

export type ViewStateChangeCallback = (viewState: ViewState) => void;

/** Zoom sensitivity: 1 = full speed, 0.6 = 60% of current zoom deltas */
const ZOOM_SENSITIVITY = 0.6;

function scaleZoomFactor(factor: number): number {
  return 1 + (factor - 1) * ZOOM_SENSITIVITY;
}

export class InputHandler {
  private canvas: HTMLCanvasElement;
  private viewState: ViewState;
  private onChange: ViewStateChangeCallback;
  private callbacks: InputCallbacks;

  // Mouse/touch state
  private isDragging = false;
  private lastX = 0;
  private lastY = 0;
  private lastTouchDistance = 0;

  // Julia picker mode state
  private juliaPickerMode = false;
  private isPickingJulia = false; // True when mouse is down in picker mode
  private juliaPickViewState: { centerX: number; centerY: number; zoom: number } | null = null;

  // Keyboard zoom state
  private keyboardZoomDirection: 1 | -1 | null = null;
  private keyboardZoomStartTime: number = 0;
  private keyboardZoomAnimationId: number | null = null;

  // Long-press location state
  private locationKeyHeld: string | null = null;
  private locationLongPressTimeout: ReturnType<typeof setTimeout> | null = null;
  private static readonly LONG_PRESS_THRESHOLD = 400; // ms

  // Long-press fractal cycle state
  private fractalKeyHeld: 'f' | 'F' | null = null;
  private fractalLongPressTimeout: ReturnType<typeof setTimeout> | null = null;

  constructor(
    canvas: HTMLCanvasElement,
    viewState: ViewState,
    onChange: ViewStateChangeCallback,
    callbacks: InputCallbacks = {}
  ) {
    this.canvas = canvas;
    this.viewState = viewState;
    this.onChange = onChange;
    this.callbacks = callbacks;

    this.setupEventListeners();
  }

  /**
   * Update callbacks (can be called after construction)
   */
  setCallbacks(callbacks: InputCallbacks): void {
    this.callbacks = { ...this.callbacks, ...callbacks };
  }

  /**
   * Enable or disable Julia picker mode
   */
  setJuliaPickerMode(enabled: boolean): void {
    this.juliaPickerMode = enabled;
    this.canvas.style.cursor = enabled ? 'crosshair' : 'grab';
  }

  /**
   * Check if Julia picker mode is active
   */
  isJuliaPickerModeActive(): boolean {
    return this.juliaPickerMode;
  }

  private setupEventListeners(): void {
    // Mouse events
    this.canvas.addEventListener('mousedown', this.handleMouseDown.bind(this));
    this.canvas.addEventListener('mousemove', this.handleMouseMove.bind(this));
    this.canvas.addEventListener('mouseup', this.handleMouseUp.bind(this));
    this.canvas.addEventListener('mouseleave', this.handleMouseUp.bind(this));
    this.canvas.addEventListener('wheel', this.handleWheel.bind(this), { passive: false });
    this.canvas.addEventListener('dblclick', this.handleDoubleClick.bind(this));

    // Touch events
    this.canvas.addEventListener('touchstart', this.handleTouchStart.bind(this), {
      passive: false,
    });
    this.canvas.addEventListener('touchmove', this.handleTouchMove.bind(this), { passive: false });
    this.canvas.addEventListener('touchend', this.handleTouchEnd.bind(this));
    this.canvas.addEventListener('touchcancel', this.handleTouchEnd.bind(this));

    // Keyboard events (on window for global capture)
    window.addEventListener('keydown', this.handleKeyDown.bind(this));
    window.addEventListener('keyup', this.handleKeyUp.bind(this));
  }

  private getCanvasRect(): DOMRect {
    return this.canvas.getBoundingClientRect();
  }

  private getScreenCoords(clientX: number, clientY: number): [number, number] {
    const rect = this.getCanvasRect();
    return [clientX - rect.left, clientY - rect.top];
  }

  private getCanvasSize(): [number, number] {
    // Use CSS dimensions, not pixel dimensions (which include devicePixelRatio)
    const rect = this.getCanvasRect();
    return [rect.width, rect.height];
  }

  /**
   * Convert screen coordinates to fractal coordinates using a specific view state.
   * Used during Julia picking to maintain consistent coordinate space.
   */
  private toFractalCoordsWithView(
    screenX: number,
    screenY: number,
    screenWidth: number,
    screenHeight: number,
    view: { centerX: number; centerY: number; zoom: number }
  ): [number, number] {
    const aspect = screenWidth / screenHeight;
    const uvX = (screenX / screenWidth - 0.5) * aspect;
    const uvY = screenY / screenHeight - 0.5;
    const fractalX = view.centerX + uvX / view.zoom;
    const fractalY = view.centerY - uvY / view.zoom;
    return [fractalX, fractalY];
  }

  private notifyChange(): void {
    this.onChange(this.viewState);
  }

  // Mouse handlers
  private handleMouseDown(e: MouseEvent): void {
    if (e.button !== 0) return; // Only left button

    // Mouse interaction gates the auto-tour.
    this.callbacks.onUserInput?.();

    const [x, y] = this.getScreenCoords(e.clientX, e.clientY);

    // Julia picker mode: start continuous picking while mouse is held
    if (this.juliaPickerMode && this.callbacks.onJuliaPick) {
      const [width, height] = this.getCanvasSize();
      // Save view state at pick start - we'll use this for ALL coordinate conversions
      // during this pick session, even after the view switches to Julia mode
      this.juliaPickViewState = {
        centerX: this.viewState.centerX,
        centerY: this.viewState.centerY,
        zoom: this.viewState.zoom,
      };
      const [fractalX, fractalY] = this.toFractalCoordsWithView(
        x,
        y,
        width,
        height,
        this.juliaPickViewState
      );
      this.isPickingJulia = true;
      this.lastX = x;
      this.lastY = y;
      this.callbacks.onJuliaPick(fractalX, fractalY);
      return;
    }

    this.isDragging = true;
    this.lastX = x;
    this.lastY = y;
    this.canvas.style.cursor = 'grabbing';
  }

  private handleMouseMove(e: MouseEvent): void {
    const [x, y] = this.getScreenCoords(e.clientX, e.clientY);

    // Julia picking mode: continuously update Julia constant while mouse is held
    if (this.isPickingJulia && this.callbacks.onJuliaPick && this.juliaPickViewState) {
      const [width, height] = this.getCanvasSize();
      // Use saved view state for conversion - keeps us in Mandelbrot coordinate space
      const [fractalX, fractalY] = this.toFractalCoordsWithView(
        x,
        y,
        width,
        height,
        this.juliaPickViewState
      );
      this.callbacks.onJuliaPick(fractalX, fractalY);
      this.lastX = x;
      this.lastY = y;
      return;
    }

    if (!this.isDragging) return;

    const deltaX = x - this.lastX;
    const deltaY = y - this.lastY;

    const [width, height] = this.getCanvasSize();
    this.viewState.pan(deltaX, deltaY, width, height);
    this.notifyChange();

    this.lastX = x;
    this.lastY = y;
  }

  private handleMouseUp(): void {
    if (this.isPickingJulia) {
      this.isPickingJulia = false;
      this.juliaPickViewState = null;
      this.callbacks.onJuliaPickEnd?.();
      return;
    }
    if (this.isDragging) {
      this.isDragging = false;
      this.canvas.style.cursor = 'grab';
    }
  }

  private handleWheel(e: WheelEvent): void {
    e.preventDefault();

    // Notify that user is interacting (cancels tourist mode)
    this.callbacks.onUserInput?.();

    const [x, y] = this.getScreenCoords(e.clientX, e.clientY);
    const raw = e.deltaY > 0 ? 0.9 : 1.1;
    const zoomFactor = scaleZoomFactor(raw);

    const [width, height] = this.getCanvasSize();
    this.viewState.zoomAt(x, y, zoomFactor, width, height);
    this.notifyChange();
  }

  private handleDoubleClick(e: MouseEvent): void {
    // Double-click zoom gates the auto-tour.
    this.callbacks.onUserInput?.();

    const [x, y] = this.getScreenCoords(e.clientX, e.clientY);
    const [width, height] = this.getCanvasSize();
    this.viewState.zoomToPoint(x, y, scaleZoomFactor(2.0), width, height);
    this.notifyChange();
  }

  // Touch handlers
  private getTouchDistance(touches: TouchList): number {
    if (touches.length < 2) return 0;
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.sqrt(dx * dx + dy * dy);
  }

  private getTouchCenter(touches: TouchList): [number, number] {
    if (touches.length === 0) return [0, 0];
    if (touches.length === 1) {
      return this.getScreenCoords(touches[0].clientX, touches[0].clientY);
    }
    const x = (touches[0].clientX + touches[1].clientX) / 2;
    const y = (touches[0].clientY + touches[1].clientY) / 2;
    return this.getScreenCoords(x, y);
  }

  private handleTouchStart(e: TouchEvent): void {
    // Notify that user is interacting (cancels tourist mode)
    this.callbacks.onUserInput?.();

    if (e.touches.length === 1) {
      // Single touch - start pan
      this.isDragging = true;
      const [x, y] = this.getScreenCoords(e.touches[0].clientX, e.touches[0].clientY);
      this.lastX = x;
      this.lastY = y;
    } else if (e.touches.length === 2) {
      // Two touches - prepare for pinch zoom
      this.isDragging = false;
      this.lastTouchDistance = this.getTouchDistance(e.touches);
    }
  }

  private handleTouchMove(e: TouchEvent): void {
    e.preventDefault();

    if (e.touches.length === 1 && this.isDragging) {
      // Single touch pan
      const [x, y] = this.getScreenCoords(e.touches[0].clientX, e.touches[0].clientY);
      const deltaX = x - this.lastX;
      const deltaY = y - this.lastY;

      const [width, height] = this.getCanvasSize();
      this.viewState.pan(deltaX, deltaY, width, height);
      this.notifyChange();

      this.lastX = x;
      this.lastY = y;
    } else if (e.touches.length === 2) {
      // Pinch zoom
      const distance = this.getTouchDistance(e.touches);
      const center = this.getTouchCenter(e.touches);

      if (this.lastTouchDistance > 0) {
        const raw = distance / this.lastTouchDistance;
        const zoomFactor = scaleZoomFactor(raw);
        const [width, height] = this.getCanvasSize();
        this.viewState.zoomAt(center[0], center[1], zoomFactor, width, height);
        this.notifyChange();
      }

      this.lastTouchDistance = distance;
    }
  }

  private handleTouchEnd(): void {
    this.isDragging = false;
    this.lastTouchDistance = 0;
  }

  // Keyboard handlers
  private handleKeyDown(e: KeyboardEvent): void {
    // Ignore if typing in an input field
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
      return;
    }

    // Any key press counts as user interaction (gates the auto-tour).
    this.callbacks.onUserInput?.();

    switch (e.key) {
      case '+':
      case '=': // Allow unshifted + key
        e.preventDefault();
        this.callbacks.onIterationAdjust?.(1);
        break;
      case '-':
      case '_': // Allow shifted - key
        e.preventDefault();
        this.callbacks.onIterationAdjust?.(-1);
        break;
      case '0':
        e.preventDefault();
        this.callbacks.onIterationReset?.();
        break;
      case 'c':
        e.preventDefault();
        this.callbacks.onCosinePaletteCycle?.(1);
        break;
      case 'C':
        e.preventDefault();
        this.callbacks.onCosinePaletteCycle?.(-1);
        break;
      case 'g':
        e.preventDefault();
        this.callbacks.onGradientPaletteCycle?.(1);
        break;
      case 'G':
        e.preventDefault();
        this.callbacks.onGradientPaletteCycle?.(-1);
        break;
      case '[':
      case ',':
        e.preventDefault();
        this.callbacks.onColorOffsetAdjust?.(-0.05);
        break;
      case ']':
      case '.':
        e.preventDefault();
        this.callbacks.onColorOffsetAdjust?.(0.05);
        break;
      case '{':
      case '<':
        e.preventDefault();
        this.callbacks.onColorOffsetAdjust?.(-0.15);
        break;
      case '}':
      case '>':
        e.preventDefault();
        this.callbacks.onColorOffsetAdjust?.(0.15);
        break;
      case 'r':
      case 'R':
        e.preventDefault();
        this.callbacks.onColorOffsetReset?.();
        break;
      // Note: 'a'/'A' for AA toggle removed - not used in WebGPU version
      case 'b':
        // b: extend bright region (make more of image bright)
        e.preventDefault();
        this.callbacks.onBrightnessAdjust?.(1);
        break;
      case 'B':
        // Shift+B: contract bright region (make less of image bright)
        e.preventDefault();
        this.callbacks.onBrightnessAdjust?.(-1);
        break;
      case 'd':
        // d: reset HDR brightness bias
        e.preventDefault();
        this.callbacks.onBrightnessReset?.();
        break;
      case 'x':
      case 'X':
        // x: switch between HDR and SDR output
        e.preventDefault();
        this.callbacks.onToggleHdr?.();
        break;
      case 'f':
        e.preventDefault();
        // Start long-press detection (unless already held or repeating)
        if (!e.repeat && this.fractalKeyHeld !== 'f') {
          this.fractalKeyHeld = 'f';
          this.fractalLongPressTimeout = setTimeout(() => {
            if (this.fractalKeyHeld === 'f') {
              // Long press - animate fractal transition
              this.callbacks.onFractalCycleAnimate?.(1);
              this.fractalKeyHeld = null; // Prevent short-press on key up
            }
          }, InputHandler.LONG_PRESS_THRESHOLD);
        }
        break;
      case 'F':
        e.preventDefault();
        // Start long-press detection (unless already held or repeating)
        if (!e.repeat && this.fractalKeyHeld !== 'F') {
          this.fractalKeyHeld = 'F';
          this.fractalLongPressTimeout = setTimeout(() => {
            if (this.fractalKeyHeld === 'F') {
              // Long press - animate fractal transition (reverse)
              this.callbacks.onFractalCycleAnimate?.(-1);
              this.fractalKeyHeld = null; // Prevent short-press on key up
            }
          }, InputHandler.LONG_PRESS_THRESHOLD);
        }
        break;
      case 'j':
      case 'J':
        e.preventDefault();
        this.callbacks.onToggleJuliaMode?.();
        break;
      case 's':
      case 'S':
        e.preventDefault();
        this.callbacks.onShare?.();
        break;
      case 'i':
      case 'I':
        e.preventDefault();
        this.callbacks.onSaveScreenshot?.();
        break;
      case '1':
      case '2':
      case '3':
      case '4':
      case '5':
      case '6':
      case '7':
      case '8':
      case '9':
        e.preventDefault();
        // Start long-press detection (unless already held or repeating)
        if (!e.repeat && this.locationKeyHeld !== e.key) {
          this.locationKeyHeld = e.key;
          // Set timeout for long-press
          this.locationLongPressTimeout = setTimeout(() => {
            if (this.locationKeyHeld === e.key) {
              // Long press - animate to location
              this.callbacks.onLocationAnimate?.(e.key);
              this.locationKeyHeld = null; // Prevent short-press on key up
            }
          }, InputHandler.LONG_PRESS_THRESHOLD);
        }
        break;
      case 'h':
      case 'H':
        e.preventDefault();
        this.callbacks.onToggleHelp?.();
        break;
      case ' ':
        e.preventDefault();
        this.callbacks.onToggleScreenshotMode?.();
        break;
      case 't':
      case 'T':
        e.preventDefault();
        this.callbacks.onToggleTouristMode?.();
        break;
      case 'p':
        e.preventDefault();
        this.callbacks.onPostProcessPresetCycle?.(1);
        break;
      case 'P':
        e.preventDefault();
        this.callbacks.onPostProcessPresetCycle?.(-1);
        break;
      case 'z':
        e.preventDefault();
        if (!e.repeat) {
          this.startKeyboardZoom(1); // Zoom in
        }
        break;
      case 'Z':
        e.preventDefault();
        if (!e.repeat) {
          this.startKeyboardZoom(-1); // Zoom out
        }
        break;
    }
  }

  // Keyboard zoom handlers
  private handleKeyUp(e: KeyboardEvent): void {
    // Stop keyboard zoom when z or Z is released
    if (e.key === 'z' || e.key === 'Z') {
      this.stopKeyboardZoom();
    }

    // Handle number key release for short-press location selection
    if (e.key >= '1' && e.key <= '9') {
      if (this.locationKeyHeld === e.key) {
        // Clear the long-press timeout
        if (this.locationLongPressTimeout !== null) {
          clearTimeout(this.locationLongPressTimeout);
          this.locationLongPressTimeout = null;
        }
        // Short press - instant jump to location
        this.callbacks.onLocationSelect?.(e.key);
        this.locationKeyHeld = null;
      }
    }

    // Handle f/F key release for short-press fractal cycle.
    // Match on fractalKeyHeld (not e.key): if Shift is released a moment before
    // F, the keyup reports 'f' while we stored 'F', so an exact-case compare
    // would miss — leaving the long-press timer armed and spuriously firing the
    // animated cycle. Derive direction from the held key (captured at keydown,
    // when Shift state is reliable).
    if ((e.key === 'f' || e.key === 'F') && this.fractalKeyHeld !== null) {
      // Clear the long-press timeout
      if (this.fractalLongPressTimeout !== null) {
        clearTimeout(this.fractalLongPressTimeout);
        this.fractalLongPressTimeout = null;
      }
      // Short press - instant fractal cycle
      const direction = this.fractalKeyHeld === 'f' ? 1 : -1;
      this.callbacks.onFractalCycle?.(direction as 1 | -1);
      this.fractalKeyHeld = null;
    }
  }

  /**
   * Start continuous keyboard zoom
   * @param direction 1 for zoom in, -1 for zoom out
   */
  private startKeyboardZoom(direction: 1 | -1): void {
    // If already zooming in a different direction, stop first
    if (this.keyboardZoomAnimationId !== null) {
      this.stopKeyboardZoom();
    }

    this.keyboardZoomDirection = direction;
    this.keyboardZoomStartTime = performance.now();
    this.keyboardZoomAnimationId = requestAnimationFrame(this.keyboardZoomLoop.bind(this));
  }

  /**
   * Stop continuous keyboard zoom
   */
  private stopKeyboardZoom(): void {
    if (this.keyboardZoomAnimationId !== null) {
      cancelAnimationFrame(this.keyboardZoomAnimationId);
      this.keyboardZoomAnimationId = null;
    }
    this.keyboardZoomDirection = null;
  }

  /**
   * Animation loop for continuous keyboard zoom
   * Zoom rate is proportional to elapsed time, allowing fine control with quick taps
   */
  private keyboardZoomLoop(currentTime: number): void {
    if (this.keyboardZoomDirection === null) return;

    const elapsed = currentTime - this.keyboardZoomStartTime;
    this.keyboardZoomStartTime = currentTime;

    // Zoom rate: ~2x per second when holding key
    // This means quick taps (< 50ms) result in very small zoom changes
    const zoomSpeed = 0.7; // ln(2) ≈ 0.693, so ~2x/second
    const zoomExponent = this.keyboardZoomDirection * zoomSpeed * (elapsed / 1000);
    const zoomFactor = Math.exp(zoomExponent);

    // Apply zoom centered on screen center
    const [width, height] = this.getCanvasSize();
    this.viewState.zoomAt(width / 2, height / 2, zoomFactor, width, height);
    this.notifyChange();

    // Continue animation
    this.keyboardZoomAnimationId = requestAnimationFrame(this.keyboardZoomLoop.bind(this));
  }

  /**
   * Clean up event listeners
   */
  destroy(): void {
    // Event listeners will be cleaned up when canvas is removed
    // But we could explicitly remove them if needed
  }
}
