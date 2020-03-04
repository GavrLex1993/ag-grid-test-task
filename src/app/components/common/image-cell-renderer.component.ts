import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';

@Component({
    selector: 'app-image-renderer-cell',
    template: `<img src=\"{{ params.value }}\">`
})

export class ImageCellRendererComponent implements ICellRendererAngularComp {
    params: any;
    agInit(params: any) {
        this.params = params;
    }

    refresh(): boolean {
        return false;
    }
}
