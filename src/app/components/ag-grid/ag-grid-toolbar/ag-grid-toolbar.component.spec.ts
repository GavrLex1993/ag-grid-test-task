import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AgGridToolbarComponent } from './ag-grid-toolbar.component';

describe('AgGridToolbarComponent', () => {
  let component: AgGridToolbarComponent;
  let fixture: ComponentFixture<AgGridToolbarComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AgGridToolbarComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AgGridToolbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
