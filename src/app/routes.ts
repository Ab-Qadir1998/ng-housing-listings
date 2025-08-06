import { Routes } from "@angular/router";
import { Home } from "./home/home.component";
import { DetailsComponent } from "./details/details.component";

const routeConfig: Routes = [
  {
    path: "",
    component: Home,
    title: "Home Page",
  },
  {
    path: "details/:id",
    component: DetailsComponent,
    title: "Details Page",
  },
];

export default routeConfig;
