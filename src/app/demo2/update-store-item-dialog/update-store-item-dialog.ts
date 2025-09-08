import { Component, inject, model } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { Store } from '../service/store-service';

@Component({
  selector: 'update-store-item-dialog',
  standalone: true,
  templateUrl: './update-store-item-dialog.html',
  imports: [MatDialogModule, MatFormFieldModule, MatInputModule, FormsModule, MatButtonModule],
})
export class UpdateStoreItemDialog {
  readonly dialogRef = inject(MatDialogRef<UpdateStoreItemDialog>);
  readonly item = inject<Store>(MAT_DIALOG_DATA);
  readonly itemData = model(this.item.data);

  onNoClick(): void {
    this.dialogRef.close(); // 關閉 dialog，不回傳任何值
  }
}
