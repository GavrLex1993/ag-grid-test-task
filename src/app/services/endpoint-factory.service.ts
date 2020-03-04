import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { YoutubeSearchList } from '../models/youtube-search-list.model';
import { of } from 'rxjs';
import content from '../../assets/api.json';

@Injectable({
  providedIn: 'root'
})
export class EndpointFactoryService {
  readonly serverUrl = 'https://www.googleapis.com/';
  readonly loadDataUrl: string = this.serverUrl +
    'youtube/v3/search?key=AIzaSyDOfT_BO81aEZScosfTYMruJobmpjqNeEk&maxResults=50&type=video&part=snippet&q=john';

  constructor(private http: HttpClient) { }

  getLoadData(): Observable<YoutubeSearchList> {
    //return this.http.get<YoutubeSearchList>(this.loadDataUrl);
    return of<YoutubeSearchList>(content);
  }
}
