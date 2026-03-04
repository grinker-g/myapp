import { Component, OnInit, Output, Input, EventEmitter  } from '@angular/core';

@Component({
  selector: 'app-small-card',
  templateUrl: './small-card.component.html',
  styleUrls: ['./small-card.component.css']
})
export class SmallCardComponent  {
  constructor() { }
  @Input()  title ! : string;
  @Input() content ! : string
  @Input() claim ! : string;
  @Output() action : EventEmitter<void> = new EventEmitter<void>();
}
