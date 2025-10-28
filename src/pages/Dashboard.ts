import { router } from '../utils/router';
import { authService } from '../utils/auth';
import { ticketService } from '../utils/tickets';
import { showToast } from '../utils/toast';

export function DashboardPage(): HTMLElement {
  const container = document.createElement('div');
  container.className = 'min-h-screen bg-background page-transition';

  const user = authService.getCurrentUser();
  if (!user) {
    router.navigate('/auth/login');
    return container;
  }

  const stats = ticketService.getStats(user.email);

  container.innerHTML = `
    <!-- Navigation -->
    <header class="bg-card border-b border-border sticky top-0 z-10 backdrop-blur-sm bg-card/95">
      <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-3 animate-fade-in">
            <svg class="w-9 h-9 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
            </svg>
            <h1 class="text-2xl font-bold text-card-foreground">Ticketa</h1>
          </div>
          <div class="flex items-center gap-4">
            <span class="text-sm text-muted-foreground hidden sm:block">
              Welcome, <span class="font-semibold text-foreground">${user.fullName}</span>
            </span>
            <button 
              id="logout-btn"
              class="px-4 py-2 text-sm font-medium text-destructive hover:text-destructive/80 transition-smooth rounded-md hover:bg-destructive/10"
              aria-label="Logout"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>
    </header>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="mb-10 animate-fade-in">
        <h2 class="text-4xl font-bold text-foreground mb-2">Dashboard</h2>
        <p class="text-lg text-muted-foreground">Overview of your ticket management</p>
      </div>

      <!-- Stats Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <!-- Total Tickets -->
        <div class="bg-card rounded-xl p-6 shadow-md border border-border card-hover animate-fade-in cursor-pointer group" style="animation-delay: 0.1s">
          <div class="flex items-center justify-between mb-4">
            <div class="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <svg class="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
            </div>
          </div>
          <h3 class="text-3xl font-bold text-card-foreground mb-1.5">${stats.total}</h3>
          <p class="text-sm text-muted-foreground font-medium">Total Tickets</p>
        </div>

        <!-- Open Tickets -->
        <div class="bg-card rounded-xl p-6 shadow-md border border-border card-hover animate-fade-in cursor-pointer group" style="animation-delay: 0.2s">
          <div class="flex items-center justify-between mb-4">
            <div class="w-14 h-14 bg-green-500/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <svg class="w-7 h-7 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
          </div>
          <h3 class="text-3xl font-bold text-card-foreground mb-1.5">${stats.open}</h3>
          <p class="text-sm text-muted-foreground font-medium">Open Tickets</p>
        </div>

        <!-- In Progress Tickets -->
        <div class="bg-card rounded-xl p-6 shadow-md border border-border card-hover animate-fade-in cursor-pointer group" style="animation-delay: 0.3s">
          <div class="flex items-center justify-between mb-4">
            <div class="w-14 h-14 bg-amber-500/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <svg class="w-7 h-7 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
          </div>
          <h3 class="text-3xl font-bold text-card-foreground mb-1.5">${stats.inProgress}</h3>
          <p class="text-sm text-muted-foreground font-medium">In Progress</p>
        </div>

        <!-- Closed Tickets -->
        <div class="bg-card rounded-xl p-6 shadow-md border border-border card-hover animate-fade-in cursor-pointer group" style="animation-delay: 0.4s">
          <div class="flex items-center justify-between mb-4">
            <div class="w-14 h-14 bg-gray-500/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <svg class="w-7 h-7 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
          </div>
          <h3 class="text-3xl font-bold text-card-foreground mb-1.5">${stats.closed}</h3>
          <p class="text-sm text-muted-foreground font-medium">Closed Tickets</p>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex flex-col sm:flex-row gap-4 animate-fade-in" style="animation-delay: 0.5s">
        <button 
          id="view-tickets-btn"
          class="px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-xl shadow-lg hover:shadow-xl btn-hover-lift transition-smooth flex items-center justify-center gap-2 group"
          aria-label="View all tickets"
        >
          <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
          </svg>
          View All Tickets
        </button>
        <button 
          id="create-ticket-btn"
          class="px-8 py-4 bg-card text-card-foreground font-semibold rounded-xl border-2 border-border hover:border-primary hover:bg-primary/5 transition-smooth flex items-center justify-center gap-2 group"
          aria-label="Create new ticket"
        >
          <svg class="w-5 h-5 group-hover:rotate-90 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
          </svg>
          Create New Ticket
        </button>
      </div>
    </main>
  `;

  // Event listeners
  const logoutBtn = container.querySelector('#logout-btn');
  const viewTicketsBtn = container.querySelector('#view-tickets-btn');
  const createTicketBtn = container.querySelector('#create-ticket-btn');

  logoutBtn?.addEventListener('click', () => {
    authService.logout();
    showToast('Logged out successfully', 'success');
    setTimeout(() => router.navigate('/'), 500);
  });

  viewTicketsBtn?.addEventListener('click', () => router.navigate('/tickets'));
  createTicketBtn?.addEventListener('click', () => router.navigate('/tickets'));

  return container;
}
