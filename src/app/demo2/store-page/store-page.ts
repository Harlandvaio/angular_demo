import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common'; // 建議引入以使用 *ngIf, *ngFor 等
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { Store, StoreService } from '../service/store-service';
import { MatIconModule } from '@angular/material/icon'; // 注意：要引入 Module
import { MatDialog } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { AddStoreItemDialog } from '../add-store-item-dialog/add-store-item-dialog';
import { UpdateStoreItemDialog } from '../update-store-item-dialog/update-store-item-dialog';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackBarAnnotated } from '../../snack-bar-annotated/snack-bar-annotated';
import { AddStoreDialog } from '../add-store-dialog/add-store-dialog';

@Component({
  selector: 'app-store-page',
  standalone: true, // 【修正二】必須加上 standalone: true
  imports: [
    CommonModule,
    MatTableModule,
    MatIconModule, // 應引入 MatIconModule
    MatButtonModule,
    MatPaginatorModule,
  ],
  templateUrl: './store-page.html',
  styleUrl: './store-page.scss',
})
export class StorePage implements OnInit {
  private svc = inject(StoreService);
  dataSource = new MatTableDataSource<Store>([]);
  displayedColumns = ['id', 'data', 'time', 'action'];
  @ViewChild(MatPaginator) paginator!: MatPaginator; // [client分頁] 使用 @ViewChild 來取得 template 中的 MatPaginator 實例

  dataToAdd = '';
  dataToUpdate = '';
  readonly addDialog = inject(MatDialog);
  readonly updateDialog = inject(MatDialog);
  private dialogWithForm = inject(MatDialog); // dialog with form

  private _snackBar = inject(MatSnackBar);

  load() {
    this.svc.getAll$().subscribe({
      next: (res) => (this.dataSource.data = res),
      error: (err) => console.error('讀取失敗', err),
    });
  }

  ngOnInit(): void {
    this.load();
  }

  // [client分頁] 在 ngAfterViewInit 生命週期掛鉤中進行連結
  // 因為 @ViewChild 要查詢的 <mat-paginator> 元素，
  // 必須等到 Angular 的視圖 (View) 完全初始化之後才存在。
  ngAfterViewInit(): void {
    // [client分頁] 將 paginator 實例指派給 dataSource
    this.dataSource.paginator = this.paginator;
  }

  onDelete(id: string) {
    this.svc.deleteById$(id).subscribe(() => {
      this.dataSource.data = this.dataSource.data.filter((item) => item.id !== id);
      this.showNotificatio('刪除成功');
    });
  }

  onAdd() {
    const dialogRef = this.addDialog.open(AddStoreItemDialog, {
      data: { data: this.dataToAdd }, // 將資料傳入 Dialog
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result !== undefined) {
        this.dataToAdd = result;
        this.svc.save$(this.dataToAdd).subscribe((res: Store) => {
          this.dataSource.data = [...this.dataSource.data, res];
          this.showNotificatio('新增成功');
        });
      }
    });
  }

  onUpdate(item: Store) {
    const dialogRef = this.updateDialog.open(UpdateStoreItemDialog, {
      data: { id: item.id, data: item.data, time: item.time }, // 將資料傳入 Dialog
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result !== undefined) {
        this.dataToUpdate = result;
        this.svc.update$(item.id, this.dataToUpdate).subscribe((res: Store) => {
          // 把回傳的資料更新到本地
          this.dataSource.data = this.dataSource.data.map((item) => {
            if (item.id === res.id) {
              return res;
            }
            return item;
          });
          this.load();
          this.showNotificatio('更新成功');
        });
      }
    });
  }

  showNotificatio(message: string) {
    this._snackBar.openFromComponent(SnackBarAnnotated, {
      // 2. 在 openFromComponent 的設定中傳入資料
      data: {
        message: message,
        icon: 'check_circle', // 您可以動態決定要顯示哪個 icon
      },
      duration: 30000, // 顯示 3 秒
      verticalPosition: 'bottom', // 顯示在頂部
      horizontalPosition: 'end', // 水平置中
      panelClass: ['tw-success-snack'], // (可選) 加上自訂 class 來改變背景色等
    });
  }

  showErrorMessage(message: string): void {
    this._snackBar.openFromComponent(SnackBarAnnotated, {
      data: {
        message: message,
        icon: 'warning', // 顯示警告 icon
      },
      duration: 5000,
      verticalPosition: 'bottom',
      horizontalPosition: 'end',
      panelClass: ['tw-error-snack'],
    });
  }

  openAddDialog() {
    const ref = this.dialogWithForm.open(AddStoreDialog, {
      width: '480px',
      disableClose: true, // 強制用戶按下送出或取消
      autoFocus: true,
    });

    ref.afterClosed().subscribe((created: Store | null | undefined) => {
      if (created) {
        this.showNotificatio('新增成功');
        this.load(); // 重新載入表格
      }
    });
  }
}
