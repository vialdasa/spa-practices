import { Component, OnInit } from '@angular/core';
import { AppLogicService } from './services/app-logic';

@Component({
  selector: 'app-root',
  template: `
    <h1>Service hierarchy demo</h1>
    <ul>
      <li *ngFor="let item of data">{{ item }}</li>
    </ul>
  `
})
export class App implements OnInit {

  data: string[] = [];

  constructor(private appLogicService: AppLogicService) {}

  ngOnInit(): void {
    this.data = this.appLogicService.getDataAndLog();
  }
}
