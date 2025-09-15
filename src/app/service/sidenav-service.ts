import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SidenavService {
  // 1. 建立一個 BehaviorSubject 來存放 Sidenav 的開關狀態 (預設為開啟)
  private readonly _isOpen$ = new BehaviorSubject<boolean>(true);

  // 2. 建立一個 public 的 Observable，讓外部元件可以訂閱狀態變化
  public readonly isOpen$ = this._isOpen$.asObservable();

  constructor() {}

  // 3. 提供 public 方法來操作狀態
  public open(): void {
    this._isOpen$.next(true);
  }

  public close(): void {
    this._isOpen$.next(false);
  }

  public toggle(): void {
    // 取得目前的值，然後發送相反的值
    this._isOpen$.next(!this._isOpen$.getValue());
  }
}
