import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { UiStateService } from '../../../core/ui-state';

@Component({
  selector: 'app-shell-layout-header',
  imports: [MatToolbarModule, MatButtonModule, MatIconModule],
  templateUrl: './shell-layout-header.html',
  styleUrl: './shell-layout-header.scss',
})
export class ShellLayoutHeader {
  logout() {
    console.log('logout');
  }

  constructor(private uiStateService: UiStateService) {}

  // 實作給按鈕呼叫的方法
  zoomIn(): void {
    this.uiStateService.zoomIn();
  }

  zoomOut(): void {
    this.uiStateService.zoomOut();
  }
}
