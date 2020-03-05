import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { environment } from '../../../environments/environment';
import { ICellRendererParams } from 'ag-grid-community';

@Component({
    selector: 'app-link-renderer-cell',
    template: `<a href="{{environment.videoUrl}}{{params.data.id}}">{{params.value}}</a>`
})

export class LinkCellRendererComponent implements ICellRendererAngularComp {
    params: ICellRendererParams;
    environment = environment;
    agInit(params: ICellRendererParams) {
        this.params = params;
    }

    refresh(): boolean {
        return false;
    }
}
