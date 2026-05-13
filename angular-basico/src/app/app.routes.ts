import { Routes } from '@angular/router';
import { Pagina01 } from './paginas/pagina01/pagina01';
import { Pagina02 } from './paginas/pagina02/pagina02';
import { PaginaErro } from './paginas/pagina-erro/pagina-erro';
import { rotaGuard } from './autenticacao/rota-guard';

export const routes: Routes = [
    { path: 'pagina01', component: Pagina01 },
    { path: 'pagina02', component: Pagina02, canActivate:[rotaGuard] },
    { path: '', redirectTo: '/pagina01', pathMatch: 'full' },
    { path: '**', component: PaginaErro }
]