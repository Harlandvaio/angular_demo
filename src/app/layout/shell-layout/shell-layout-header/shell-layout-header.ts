import { Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { UiStateService } from '../../../core/ui-state';
import { Router } from '@angular/router';
import { SidenavService } from '../../../service/sidenav-service';

@Component({
  selector: 'app-shell-layout-header',
  imports: [MatToolbarModule, MatButtonModule, MatIconModule],
  templateUrl: './shell-layout-header.html',
  styleUrl: './shell-layout-header.scss',
})
export class ShellLayoutHeader {
  private sidenavService = inject(SidenavService);

  constructor(private uiStateService: UiStateService, private router: Router) {}

  logout() {
    this.router.navigateByUrl('/login');
  }

  toggleSidenav(): void {
    // 直接呼叫 service 的 toggle 方法
    this.sidenavService.toggle();
  }

  // 實作給按鈕呼叫的方法
  zoomIn(): void {
    this.uiStateService.zoomIn();
  }

  zoomOut(): void {
    this.uiStateService.zoomOut();
  }
}
