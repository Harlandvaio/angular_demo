import { Component, Inject, inject, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import {
  MAT_SNACK_BAR_DATA,
  MatSnackBarAction,
  MatSnackBarActions,
  MatSnackBarLabel,
  MatSnackBarRef,
} from '@angular/material/snack-bar';

@Component({
  selector: 'snack-bar-annotated-component-example-snack',
  templateUrl: 'snack-bar-annotated.html',
  styles: `
    :host {
      display: flex;
    }

    .example-pizza-party {
      color: hotpink;
    }
  `,
  imports: [MatButtonModule, MatSnackBarLabel, MatSnackBarActions, MatSnackBarAction, MatIcon],
})
export class SnackBarAnnotated {
  // 注入 MatSnackBarRef 來取得對當前 snackbar 的控制權
  public snackBarRef = inject(MatSnackBarRef);
  // 注入 MAT_SNACK_BAR_DATA 來取得從父元件傳入的資料
  public data: { message: string; icon: string } = inject(MAT_SNACK_BAR_DATA);
}
