import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { StoreService, Store } from '../service/store-service';
import { finalize } from 'rxjs/operators';
@Component({
  selector: 'app-add-store-dialog',
  imports: [
    MatDialogModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
  ],
  templateUrl: './add-store-dialog.html',
  styleUrl: './add-store-dialog.scss',
})
export class AddStoreDialog {
  private fb = inject(FormBuilder);
  private store = inject(StoreService);
  private dialogRef = inject(MatDialogRef<AddStoreDialog, Store | null>);

  submitting = signal(false);

  form = this.fb.nonNullable.group({
    data: ['', [Validators.required, Validators.maxLength(80)]],
  });

  close() {
    this.dialogRef.close(null);
  }

  onSubmit() {
    if (this.form.invalid || this.submitting()) return;
    this.submitting.set(true);

    const { data } = this.form.getRawValue();
    this.store
      .save$(data)
      .pipe(finalize(() => this.submitting.set(false)))
      .subscribe({
        next: (res) => this.dialogRef.close(res),
        error: () => this.dialogRef.close(null),
      });
  }
}
