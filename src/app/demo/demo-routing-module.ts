import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Page } from './page/page';
import { Manager } from './manager/manager';
import { Uiux } from './uiux/uiux';
const routes: Routes = [
  {
    path: "",
    component: Page
  },{
    path: "manager",
    component: Manager
  },{
    path: "uiux",
    component: Uiux
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DemoRoutingModule {}