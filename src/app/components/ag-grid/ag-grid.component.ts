import { Component, OnInit, OnDestroy } from '@angular/core';
import { EndpointFactoryService } from 'src/app/services/endpoint-factory.service';
import { YoutubeSearchList } from 'src/app/models/youtube-search-list.model';
import { VideoRowData } from 'src/app/models/video-row-data.model';
import { BehaviorSubject, Subscription } from 'rxjs';
import { ImageCellRendererComponent } from '../common/image-cell-renderer.component';
import { LinkCellRendererComponent } from '../common/link-cell-renderer.component';
import { CustomHeaderRendererComponent } from '../common/custom-header-renderer/custom-header-renderer.component';
import {
  AllModules, Module, GridApi, ColDef, GridReadyEvent,
  ColumnApi, GetContextMenuItemsParams, MenuItemDef, ValueFormatterParams
} from '@ag-grid-enterprise/all-modules';
import { environment } from '../../../environments/environment';
import { format } from '../../helpers/date-time.helper';

/* tslint:disable:component-selector */

@Component({
  selector: 'ag-grid',
  templateUrl: './ag-grid.component.html'
})
export class AgGridComponent implements OnInit, OnDestroy {

  public rowsCount = 0;
  public selectedRowsCount = 0;
  public selectionMode = false;
  public rowData = new BehaviorSubject<VideoRowData[]>([]);
  public modules: Module[] = AllModules;

  public columnDefs: ColDef[] = [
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

  private api: GridApi;
  private columnApi: ColumnApi;
  private loadDataSubscription: Subscription;

  constructor(private endpointFactoryService: EndpointFactoryService) { }

  ngOnInit(): void {
    const rows: VideoRowData[] = [];
    this.loadDataSubscription = this.endpointFactoryService.getLoadData().subscribe((result: YoutubeSearchList) => {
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

  ngOnDestroy(): void {
    this.loadDataSubscription.unsubscribe();
  }

  onGridReady(params: GridReadyEvent) {
    this.api = params.api;
    this.columnApi = params.columnApi;
    params.api.sizeColumnsToFit();
  }

  onSelectionChanged() {
    this.selectedRowsCount = this.api.getSelectedRows().length;
  }

  getContextMenuItems(params: GetContextMenuItemsParams): (string | MenuItemDef)[] {
    if (params.column.getColId() !== 'title') {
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
          const link = environment.videoUrl + params.node.data.id;
          window.open(link);
        }
      }
    ];
    return result;
  }

  getRowHeight(params: any): number {
    return params.data.thumbnailsHeight;
  }

  dateFormatter(params: ValueFormatterParams): string {
    return format(params.value, 'lll');
  }

  toggleSelectionMode(checked: boolean) {
    this.api.deselectAll();
    this.selectionMode = checked;
    this.selectedRowsCount = 0;
    this.columnApi.setColumnVisible('checkBoxes', checked);
    this.api.sizeColumnsToFit();
  }

}
