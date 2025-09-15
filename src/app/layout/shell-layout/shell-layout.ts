import { Component, inject } from '@angular/core';
import { ShellLayoutHeader } from './shell-layout-header/shell-layout-header';
import { DemoRoutingModule } from '../../demo/demo-routing-module';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { AsyncPipe } from '@angular/common';
import { SidenavService } from '../../service/sidenav-service';

@Component({
  selector: 'app-shell-layout',
  imports: [ShellLayoutHeader, DemoRoutingModule, MatSidenavModule, MatListModule, AsyncPipe],
  templateUrl: './shell-layout.html',
  styleUrl: './shell-layout.scss',
})
export class ShellLayout {
  public sidenavService = inject(SidenavService);
}
