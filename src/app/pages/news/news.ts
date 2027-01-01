import { Component, signal } from '@angular/core';
import fallbackNews from '../../../../public/data/news.json';

@Component({
  templateUrl: './news.html'
})
export class NewsPage {
  readonly articles = signal<ReadonlyArray<{ meta?: string; title?: string; body?: string }>>(fallbackNews);

  async ngOnInit() {
    try {
      const response = await fetch('data/news.json', { cache: 'no-store' });
      if (!response.ok) return;
      const items = await response.json();
      if (Array.isArray(items) && items.length && items.every(item => item && typeof item === 'object')) {
        this.articles.set(items);
      }
    } catch {
      // The bundled articles remain visible when the feed is unavailable.
    }
  }
}
