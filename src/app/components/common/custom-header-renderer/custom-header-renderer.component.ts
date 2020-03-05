import { Component } from '@angular/core';
import { IHeaderParams } from 'ag-grid-community';
import { IHeaderAngularComp } from 'ag-grid-angular';

export interface ICustomHeaderParams extends IHeaderParams {
  showCheckbox: boolean;
}

@Component({
  selector: 'app-custom-header-renderer',
  templateUrl: './custom-header-renderer.component.html'
})
export class CustomHeaderRendererComponent implements IHeaderAngularComp {
  params: ICustomHeaderParams;
  get isAllRowsSelected() {
    return this.params.api.getDisplayedRowCount() === this.params.api.getSelectedRows().length;
  }

  agInit(params: ICustomHeaderParams): void {
    this.params = params;
  }

  onCheckboxClicked() {
    if (this.isAllRowsSelected) {
      this.params.api.deselectAll();
    } else {
      this.params.api.selectAll();
    }
  }
}
