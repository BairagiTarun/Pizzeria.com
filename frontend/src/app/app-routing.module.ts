import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent} from './home/home.component';
import { CartComponent} from './cart/cart.component';
import { OrderComponent} from './order/order.component';
import { BuildPizzaComponent} from './build-pizza/build-pizza.component';

const routes: Routes = [
{path:'',component:HomeComponent},
{path:'order',component:OrderComponent},
{path:'build',component:BuildPizzaComponent},
{path:'cart',component:CartComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }