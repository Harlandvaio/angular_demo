import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Page } from './page/page';
import { Manager } from './manager/manager';
const routes: Routes = [
  {
    path: "",
    component: Page
  },{
    path: "manager",
    component: Manager
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DemoRoutingModule {}