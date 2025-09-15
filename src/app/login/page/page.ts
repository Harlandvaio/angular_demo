import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { Router } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'app-page',
  imports: [
    MatCardModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    FormsModule,
    ReactiveFormsModule,
  ],
  templateUrl: './page.html',
  styleUrl: './page.scss',
})
export class Page {
  private fb = inject(FormBuilder);
  private authSvc = inject(AuthService);
  protected tokenSvc = inject(TokenService);
  private router = inject(Router);

  form = this.fb.nonNullable.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  submitting = signal(false);

  onLogin() {
    if (this.form.invalid || this.submitting()) return;
    this.submitting.set(true);
    const { username, password } = this.form.getRawValue();

    const request: LoginRequest = {
      un: username,
      pw: password,
    };
    this.authSvc
      .login(request)
      .pipe(finalize(() => this.submitting.set(false)))
      .subscribe((data) => {
        if (data.token) {
          this.tokenSvc.setToken(data.token);
        } else {
          throw new Error('Unrecognized access token');
        }
      });
  }

  onEntry() {
    this.router.navigate(['/store']);
  }

  onLogout() {
    this.tokenSvc.clearToken();
  }
}
