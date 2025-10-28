// Simple client-side router for SPA
export type Route = {
  path: string;
  component: () => HTMLElement;
  protected?: boolean;
};

class Router {
  private routes: Route[] = [];
  private currentPath: string = '/';

  constructor() {
    window.addEventListener('popstate', () => this.handleRoute());
    document.addEventListener('DOMContentLoaded', () => this.handleRoute());
  }

  addRoute(route: Route) {
    this.routes.push(route);
  }

  navigate(path: string) {
    window.history.pushState({}, '', path);
    this.handleRoute();
  }

  private handleRoute() {
    const path = window.location.pathname;
    this.currentPath = path;

    const route = this.routes.find(r => r.path === path) || this.routes.find(r => r.path === '/');

    if (!route) {
      this.render404();
      return;
    }

    // Check if route is protected and user is not authenticated
    if (route.protected && !this.isAuthenticated()) {
      this.navigate('/auth/login');
      return;
    }

    const appRoot = document.getElementById('root');
    if (appRoot) {
      appRoot.innerHTML = '';
      appRoot.appendChild(route.component());
    }
  }

  private isAuthenticated(): boolean {
    const session = localStorage.getItem('ticketapp_session');
    return !!session;
  }

  private render404() {
    const appRoot = document.getElementById('root');
    if (appRoot) {
      appRoot.innerHTML = '<div class="min-h-screen flex items-center justify-center"><h1 class="text-4xl font-bold">404 - Page Not Found</h1></div>';
    }
  }
}

export const router = new Router();
