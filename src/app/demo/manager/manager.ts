import { Component, inject, Input, OnInit } from '@angular/core';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { CounterService, CounterState } from '../service/counter-service';
import { Router } from '@angular/router';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'app-manager',
  imports: [
    MatTableModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    FormsModule,
    MatChipsModule,
  ],
  templateUrl: './manager.html',
  styleUrl: './manager.scss',
})
export class Manager implements OnInit {
  private svc: CounterService = inject(CounterService);
  private router: Router = inject(Router);
  displayedColumns = ['id', 'value', 'actions'];
  @Input() dataSource = new MatTableDataSource<CounterState>([]);
  counterName: string = '';

  ngOnInit() {
    this.reload();
  }

  reload() {
    // 重新指派陣列，確保 MatTable 變更偵測
    this.dataSource.data = [...this.svc.getAllCounters()];
  }

  inc(id: string) {
    this.svc.incrementCounter(id);
    this.reload();
  }

  reset(id: string) {
    this.svc.resetCounter(id);
    this.reload();
  }

  remove(id: string) {
    this.svc.removeCounter(id);
    this.reload();
  }

  // goToDemo() {
  //   this.router.navigate(['/demo']);
  // }

  addCounter() {
    if (this.counterName.trim() === '') {
      return;
    }

    this.svc.addCounter(this.counterName);
    this.counterName = '';
    this.reload();
  }
}
