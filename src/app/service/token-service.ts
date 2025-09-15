import { computed, Injectable, signal } from '@angular/core';

export interface Token {
  sub: string;
  iat: number;
  exp: number;
}

@Injectable({
  providedIn: 'root',
})
export class TokenService {
  isLoggedIn() {
    throw new Error('Method not implemented.');
  }
  private rawToken = signal<string | null>(null);
  private payload = signal<Token | null>(null);

  readonly subject = computed(() => this.payload()?.sub ?? null);
  readonly isExpired = computed(() => {
    const exp = this.payload()?.exp;
    if (!exp) {
      return;
    }
    return Date.now() >= exp * 1000;
  });

  constructor() {
    const saved = sessionStorage.getItem('auth_token');
    if (saved) {
      this.setToken(saved);
      this.payload.set(this.decodePayload(saved));
    }
  }

  setToken(token: string) {
    this.rawToken.set(token);
    this.payload.set(this.decodePayload(token));
    sessionStorage.setItem('auth_token', token);
  }

  getToken() {
    return this.rawToken();
  }

  getPayload() {
    return this.payload();
  }

  // === 解析 JWT ===
  private decodePayload(token: string): Token | null {
    try {
      const payload = token.split('.')[1];
      const decoded = atob(payload.replace(/-/g, '+').replace(/_/g, '/')); // Base64URL
      return JSON.parse(decoded) as Token;
    } catch (e) {
      console.error('JWT 解析失敗', e);
      return null;
    }
  }
}
