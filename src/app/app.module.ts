import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { AgGridModule } from 'ag-grid-angular';
import { ModuleRegistry, AllModules } from '@ag-grid-enterprise/all-modules';
import { HttpClientModule } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatToolbarModule } from '@angular/material/toolbar';

import { AppComponent } from './app.component';
import { AgGridComponent } from './components/ag-grid/ag-grid.component';
import { ImageCellRendererComponent } from './components/common/image-cell-renderer.component';
import { LinkCellRendererComponent } from './components/common/link-cell-renderer.component';
import { AgGridToolbarComponent } from './components/ag-grid/ag-grid-toolbar/ag-grid-toolbar.component';
import { CustomHeaderRendererComponent } from './components/common/custom-header-renderer/custom-header-renderer.component';

@NgModule({
  declarations: [
    AppComponent,
    AgGridComponent,
    AgGridToolbarComponent,
    ImageCellRendererComponent,
    LinkCellRendererComponent,
    CustomHeaderRendererComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    AgGridModule.withComponents([ImageCellRendererComponent, LinkCellRendererComponent, CustomHeaderRendererComponent]),
    BrowserAnimationsModule,
    MatSlideToggleModule,
    MatToolbarModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {
  constructor() {
    ModuleRegistry.registerModules(AllModules);
  }
}
