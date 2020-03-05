import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import content from '../../../assets/api.json';
import { AgGridComponent } from './ag-grid.component';
import { EndpointFactoryService } from 'src/app/services/endpoint-factory.service';
import { of } from 'rxjs';
import { YoutubeSearchList } from 'src/app/models/youtube-search-list.model';
import moment from 'moment';
import { VideoRowData } from 'src/app/models/video-row-data.model.js';
import { AgGridModule } from 'ag-grid-angular';
import { ImageCellRendererComponent } from '../common/image-cell-renderer.component.js';
import { LinkCellRendererComponent } from '../common/link-cell-renderer.component.js';
import { CustomHeaderRendererComponent } from '../common/custom-header-renderer/custom-header-renderer.component.js';
import { FormsModule } from '@angular/forms';

describe('AgGridComponent', () => {
  let component: AgGridComponent;
  let fixture: ComponentFixture<AgGridComponent>;

  beforeEach(async(() => {
    const popupServiceStub = {
      getLoadData: () => {
        return of<YoutubeSearchList>(content);
      }
    };
    TestBed.configureTestingModule({
      imports: [FormsModule,
        AgGridModule.withComponents([ImageCellRendererComponent, LinkCellRendererComponent, CustomHeaderRendererComponent])],
      declarations: [AgGridComponent, ImageCellRendererComponent, LinkCellRendererComponent, CustomHeaderRendererComponent],
      providers: [{ provide: EndpointFactoryService, useValue: popupServiceStub }]
    })
      .compileComponents();
    fixture = TestBed.createComponent(AgGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  beforeEach(() => {
    const rows: VideoRowData[] = [];
    content.items.forEach(element => {
      rows.push({
        id: element.id.videoId,
        title: element.snippet.title,
        description: element.snippet.description,
        publishedAt: new Date(element.snippet.publishedAt),
        thumbnails: element.snippet.thumbnails.default.url,
        thumbnailsHeight: element.snippet.thumbnails.default.height
      });
    });
    component.rowData.next(rows);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('grid API is available after `detectChanges`', () => {
    fixture.detectChanges();
    expect(component.api).toBeTruthy();
  });

  it('date is formatted', () => {
    const params = { value: '2011-05-12T20:01:31.000Z' };
    expect(component.dateFormatter(params)).toEqual(moment('2011-05-12T20:01:31.000Z').format('lll'));
  });

  it('toggle selection mode works correctly', () => {
    component.toggleSelectionMode(true);
    expect(component.selectionMode).toBeTrue();
    expect(component.selectedRowsCount).toEqual(0);
    const column = component.columnApi.getColumn('checkBoxes');
    expect(column.isVisible()).toBeTrue();
  });

  it('total count works correctly', () => {
    expect(component.rowsCount).toEqual(50);
  });

  it('selected count works correctly', () => {
    component.toggleSelectionMode(true);
    component.api.selectAll();
    component.onSelectionChanged();
    expect(component.selectedRowsCount).toEqual(50);
  });

});
