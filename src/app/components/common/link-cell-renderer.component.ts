import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';

@Component({
    selector: 'app-link-renderer-cell',
    template: `<a href="https://www.youtube.com/watch?v={{params.data.id}}">{{params.value}}</a>`
})

export class LinkCellRendererComponent implements ICellRendererAngularComp {
    params: any;
    agInit(params: any) {
        this.params = params;
    }

    refresh(): boolean {
        return false;
    }
}
