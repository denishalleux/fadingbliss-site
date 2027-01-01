import { Routes } from '@angular/router';
import { NewsPage } from './pages/news/news';
import { BioPage } from './pages/bio/bio';
import { DiscographyPage } from './pages/discography/discography';
import { LivePage } from './pages/live/live';
import { LinksPage } from './pages/links/links';
import { ContactPage } from './pages/contact/contact';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'news' },
  { path: 'news', component: NewsPage },
  { path: 'bio', component: BioPage },
  { path: 'discography', component: DiscographyPage },
  { path: 'live', component: LivePage },
  { path: 'links', component: LinksPage },
  { path: 'contact', component: ContactPage },
  { path: '**', redirectTo: 'news' }
];
