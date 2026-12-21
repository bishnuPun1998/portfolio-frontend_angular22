import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'portal/**',
    renderMode: RenderMode.Client
  },
   {
    path: 'login',
    renderMode: RenderMode.Client
  },
  {
    path: 'u/:username',
    renderMode: RenderMode.Server
  },
   {
    path: 'u/:username/projects/:slug',
    renderMode: RenderMode.Server
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
