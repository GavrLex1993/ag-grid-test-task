import { Component, ViewChild, ElementRef } from '@angular/core';
import { IHeaderParams } from 'ag-grid-community';
import { IHeaderAngularComp } from 'ag-grid-angular';

interface CustomHeaderParams extends IHeaderParams {
  showCheckbox: boolean;
}

@Component({
  selector: 'app-custom-header-renderer',
  templateUrl: './custom-header-renderer.component.html',
  styleUrls: ['./custom-header-renderer.component.scss']
})
export class CustomHeaderRendererComponent implements IHeaderAngularComp {
  params: CustomHeaderParams;
  get isAllRowsSelected() {
    return this.params.api.getSelectedRows().length === this.params.api.getDisplayedRowCount();
  }

  agInit(params): void {
    this.params = params;
  }

  onCheckboxClicked(event) {
    if (this.isAllRowsSelected) {
      this.params.api.deselectAll();
    } else {
      this.params.api.selectAll();
    }
  }
}
