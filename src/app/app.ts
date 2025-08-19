import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { List } from "./tasks/list/list";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [List],
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
})
export class App {
  
}