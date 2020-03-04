import { Component, OnInit } from '@angular/core';
import moment, { Moment } from 'moment';
import { EndpointFactoryService } from 'src/app/services/endpoint-factory.service';
import { YoutubeSearchList } from 'src/app/models/youtube-search-list.model';
import { VideoRowData } from 'src/app/models/video-row-data.model';
import { BehaviorSubject } from 'rxjs';
import { ImageCellRendererComponent } from '../common/image-cell-renderer.component';
import { LinkCellRendererComponent } from '../common/link-cell-renderer.component';
import { CustomHeaderRendererComponent } from '../common/custom-header-renderer/custom-header-renderer.component';
import { AllModules, Module } from '@ag-grid-enterprise/all-modules';

/* tslint:disable:component-selector */

@Component({
  selector: 'ag-grid',
  templateUrl: './ag-grid.component.html',
  styleUrls: ['./ag-grid.component.scss']
})
export class AgGridComponent implements OnInit {

  public rowsCount = 0;
  public selectedRowsCount = 0;
  public selectionMode = false;
  public rowData = new BehaviorSubject<VideoRowData[]>([]);
  public modules: Module[] = AllModules;

  public columnDefs = [
    {
      headerName: '',
      field: 'checkBoxes',
      headerComponentFramework: CustomHeaderRendererComponent,
      checkboxSelection: true,
      hide: true,
      headerComponentParams: { showCheckbox: true },
      suppressMenu: true,
      width: 50,
      maxWidth: 50,
      minWidth: 50
    },
    {
      headerName: '',
      field: 'thumbnails',
      cellRendererFramework: ImageCellRendererComponent,
      cellStyle: { 'white-space': 'normal' },
      suppressMenu: true,
      autoHeight: true,
      width: 150,
      maxWidth: 150,
      minWidth: 150
    },
    {
      headerName: 'Published on',
      field: 'publishedAt',
      valueFormatter: this.dateFormatter,
      suppressMenu: true,
      autoHeight: true,
      width: 150,
      maxWidth: 150,
      minWidth: 150
    },
    {
      headerName: 'Video Title',
      field: 'title',
      cellRendererFramework: LinkCellRendererComponent,
      cellStyle: { 'white-space': 'normal' },
      suppressMenu: true,
      autoHeight: true,
      width: 400,
      maxWidth: 700,
      minWidth: 300
    },
    {
      headerName: 'Description',
      field: 'description',
      cellStyle: { 'white-space': 'normal' },
      suppressMenu: true,
      autoHeight: true,
      width: 400,
      maxWidth: 700,
      minWidth: 300
    }
  ];

  public rendererComponents = {
    thumbnailRenderer: ImageCellRendererComponent,
    titleRendered: LinkCellRendererComponent,
    agColumnHeader: CustomHeaderRendererComponent
  };

  private api;
  private columnApi;

  constructor(private endpointFactoryService: EndpointFactoryService) { }

  ngOnInit(): void {
    const rows: VideoRowData[] = [];
    this.endpointFactoryService.getLoadData().subscribe((result: YoutubeSearchList) => {
      result.items.forEach(element => {
        rows.push({
          id: element.id.videoId,
          title: element.snippet.title,
          description: element.snippet.description,
          publishedAt: new Date(element.snippet.publishedAt),
          thumbnails: element.snippet.thumbnails.default.url,
          thumbnailsHeight: element.snippet.thumbnails.default.height
        });
      });
      this.rowData.next(rows);
      this.rowsCount = rows.length;
    });
  }

  onGridReady(params) {
    this.api = params.api;
    this.columnApi = params.columnApi;
    params.api.sizeColumnsToFit();

    // setTimeout(() => {
    //   params.api.resetRowHeights();
    // }, 1000);
  }

  onSelectionChanged() {
    this.selectedRowsCount = this.api.getSelectedRows().length;
  }

  getContextMenuItems(params) {
    if (params.column.colId !== 'title') {
      return [];
    }
    const result = [
      'copy',
      'copyWithHeaders',
      'paste',
      'separator',
      {
        name: 'Open in new tab',
        icon: '<img style="width: 16px; vertical-align: middle;" src="assets/images/icons8-external-link-24.png"/>',
        action: () => {
          const link = 'https://www.youtube.com/watch?v=' + params.node.data.id;
          window.open(link);
        }
      }
    ];
    return result;
  }

  getRowHeight(params: any) {
    return params.data.thumbnailsHeight;
  }

  dateFormatter(params) {
    const date: Moment = moment(params.value);
    return date.isValid ? date.format('lll') : '';
  }

  toggleSelectionMode(checked: boolean) {
    this.api.deselectAll();
    this.selectionMode = checked;
    this.selectedRowsCount = 0;
    this.columnApi.setColumnVisible('checkBoxes', checked);
    this.api.sizeColumnsToFit();
  }

}
