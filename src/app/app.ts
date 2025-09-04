import { Component, OnDestroy, OnInit, Inject, Renderer2, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common'; // 引入 DOCUMENT
import { Subscription } from 'rxjs';
import { RouterOutlet } from '@angular/router';
import { UiStateService } from './core/ui-state';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit, OnDestroy {
  protected readonly title = signal('mitac-ng-app');

  private zoomSub!: Subscription;

  constructor(
    private uiStateService: UiStateService,
    private renderer: Renderer2,
    @Inject(DOCUMENT) private document: Document
  ) {}

  ngOnInit(): void {
    const bodyElement = this.document.body;

    // 訂閱 zoomLevel$ 的變化
    this.zoomSub = this.uiStateService.zoomLevel$.subscribe((level) => {
      // 【關鍵】使用 renderer 來安全地設定 <body> 元素的 zoom 樣式
      this.renderer.setStyle(bodyElement, 'zoom', level);
      console.log(`Page zoom set to: ${level * 100}%`);
    });
  }

  ngOnDestroy(): void {
    // 在元件銷毀時，取消訂閱並重設 zoom
    if (this.zoomSub) {
      this.zoomSub.unsubscribe();
    }
    // (可選) 離開應用程式時恢復正常大小
    this.renderer.setStyle(this.document.body, 'zoom', 1);
  }
}
