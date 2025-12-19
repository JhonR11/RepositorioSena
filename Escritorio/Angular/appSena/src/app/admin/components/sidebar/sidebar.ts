import { Component } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { Navbar } from "../navbar/navbar";


@Component({
  selector: 'app-sidebar',
  imports: [RouterOutlet, Navbar, RouterLinkWithHref],
  templateUrl: './sidebar.html',
})
export class Sidebar { }
