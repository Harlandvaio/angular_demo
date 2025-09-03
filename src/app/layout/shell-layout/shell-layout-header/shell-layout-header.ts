import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-shell-layout-header',
  imports: [MatToolbarModule, MatButtonModule, MatIconModule],
  templateUrl: './shell-layout-header.html',
  styleUrl: './shell-layout-header.scss'
})
export class ShellLayoutHeader {
  logout() {
    console.log('logout');
  }
}
