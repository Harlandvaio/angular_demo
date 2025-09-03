import { Component } from '@angular/core';
import { ShellLayoutHeader } from "./shell-layout-header/shell-layout-header";
import { DemoRoutingModule } from "../../demo/demo-routing-module";
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-shell-layout',
  imports: [ShellLayoutHeader, DemoRoutingModule, MatSidenavModule, MatListModule],
  templateUrl: './shell-layout.html',
  styleUrl: './shell-layout.scss'
})
export class ShellLayout {

}