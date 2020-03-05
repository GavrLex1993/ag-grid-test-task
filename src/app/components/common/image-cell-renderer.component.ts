import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';

@Component({
    selector: 'app-image-renderer-cell',
    template: `<img src=\"{{ params.value }}\">`
})

export class ImageCellRendererComponent implements ICellRendererAngularComp {
    params: ICellRendererParams;
    agInit(params: ICellRendererParams) {
        this.params = params;
    }

    refresh(): boolean {
        return false;
    }
}
