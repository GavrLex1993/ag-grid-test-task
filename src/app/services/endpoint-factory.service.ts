import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { YoutubeSearchList } from '../models/youtube-search-list.model';
import { of } from 'rxjs';
import content from '../../assets/api.json';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class EndpointFactoryService {
  readonly loadDataUrl: string = environment.serverUrl + environment.apiEndpoint;

  constructor(private http: HttpClient) { }

  getLoadData(): Observable<YoutubeSearchList> {
    // return this.http.get<YoutubeSearchList>(this.loadDataUrl);
    return of<YoutubeSearchList>(content);
  }
}
