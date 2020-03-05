import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';

@Component({
  // tslint:disable-next-line: component-selector
  selector: 'ag-grid-toolbar',
  templateUrl: './ag-grid-toolbar.component.html',
  styleUrls: ['./ag-grid-toolbar.component.scss']
})
export class AgGridToolbarComponent implements OnInit {

  @Input() rowsCount: number;
  @Input() selectedRowsCount: number;
  @Input() selectionMode: boolean;
  @Output() toggleCheckColumn = new EventEmitter<boolean>();

  constructor() { }

  ngOnInit() {

  }

  onToggleChange(event: MatSlideToggleChange) {
    this.toggleCheckColumn.emit(event.checked);
  }

}

