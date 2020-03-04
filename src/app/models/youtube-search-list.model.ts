import { YoutubeSearchItem } from './youtube-search-item.model';

export interface YoutubeSearchList {
    kind: string;
    etag: string;
    nextPageToken: string;
    regionCode: string;

    pageInfo: {
        totalResults: number;
        resultsPerPage: number;
    };

    items: YoutubeSearchItem[];
}
