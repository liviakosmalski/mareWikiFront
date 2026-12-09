import { Routes } from '@angular/router';

import { NotFoundView } from './views/not-found/not-found.view';
import { HomeView } from './views/home/home.view';
import { TableView } from './views/table/table.view';
import { ArticleView } from './views/article/article.view';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    {
        path: 'home',
        component: HomeView
    },
    {
        path: 'ancestries',
        component: TableView,
        data: {
            tableConfig: 'ancestries'
        }
    },
    {
        path: 'article/:type/:id',
        component: ArticleView
    },
    {
        path: '**',
        component: NotFoundView
    }
];