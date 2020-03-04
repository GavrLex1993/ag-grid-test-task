import { Thumbnail } from './thumbnail.model';

export interface YoutubeSearchItem {
    kind: string;
    etag: string;

    id: {
        kind: string;
        videoId: string;
    };

    snippet: {
        publishedAt: string;
        channelId: string;
        title: string;
        description: string;
        thumbnails: {
            default: Thumbnail;
            medium: Thumbnail;
            high: Thumbnail;
        },
        channelTitle: string,
        liveBroadcastContent: string
    };
}
