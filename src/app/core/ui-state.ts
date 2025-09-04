// src/app/core/ui-state.ts

import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UiStateService {
  // 1. 初始縮放比例為 1 (100%)
  private initialZoomLevel = 1;

  // 2. BehaviorSubject 現在存放的是縮放比例
  private readonly _zoomLevel$ = new BehaviorSubject<number>(this.initialZoomLevel);

  // 3. 同樣提供一個 public 的 Observable
  public readonly zoomLevel$ = this._zoomLevel$.asObservable();

  constructor() {}

  // 4. 修改 public 方法來操作縮放比例
  public zoomIn(): void {
    const currentZoom = this._zoomLevel$.getValue();
    // 限制最大縮放比例，例如 1.5 (150%)
    if (currentZoom < 1.5) {
      this._zoomLevel$.next(currentZoom + 0.1); // 每次放大 10%
    }
  }

  public zoomOut(): void {
    const currentZoom = this._zoomLevel$.getValue();
    // 限制最小縮放比例，例如 0.8 (80%)
    if (currentZoom > 0.8) {
      this._zoomLevel$.next(currentZoom - 0.1); // 每次縮小 10%
    }
  }

  public resetZoom(): void {
    this._zoomLevel$.next(this.initialZoomLevel);
  }
}
