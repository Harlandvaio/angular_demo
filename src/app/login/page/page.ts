import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { Router } from '@angular/router';
@Component({
  selector: 'app-page',
  imports: [MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule],
  templateUrl: './page.html',
  styleUrl: './page.scss',
})
export class Page {
  // 預設隱藏密碼
  hidePassword = true;

  constructor(private router: Router) {}

  login() {
    // service做身分驗證
    // 重導到demo
    this.router.navigateByUrl('/demo');
  }
}
