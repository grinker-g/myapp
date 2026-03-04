import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Laval } from '../../models/component-model/laval';

@Component({
  selector: 'app-extended-card',
  templateUrl: './extended-card.component.html',
  styleUrls: ['./extended-card.component.css']
})
export class ExtendedCardComponent implements OnInit {

  constructor() { }
  @Input()  title ! : string;
  @Input() contents ! : Laval[];
  @Input() claim ! : string[];
  @Output() action = new EventEmitter<void>();

  ngOnInit() {
  }

}
