import { Component, inject, model } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';

export interface DialogData {
  data: string;
}

@Component({
  selector: 'add-store-item-dialog',
  standalone: true,
  templateUrl: './add-store-item-dialog.html',
  imports: [MatDialogModule, MatFormFieldModule, MatInputModule, FormsModule, MatButtonModule],
})
export class AddStoreItemDialog {
  readonly dialogRef = inject(MatDialogRef<AddStoreItemDialog>);
  readonly data = inject<DialogData>(MAT_DIALOG_DATA);
  readonly itemData = model('');

  onNoClick(): void {
    this.dialogRef.close(); // 關閉 dialog，不回傳任何值
  }
}
