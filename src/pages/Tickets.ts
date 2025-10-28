import { router } from '../utils/router';
import { authService } from '../utils/auth';
import { ticketService, Ticket } from '../utils/tickets';
import { showToast } from '../utils/toast';

export function TicketsPage(): HTMLElement {
  const container = document.createElement('div');
  container.className = 'min-h-screen bg-background page-transition';

  const user = authService.getCurrentUser();
  if (!user) {
    router.navigate('/auth/login');
    return container;
  }

  let tickets = ticketService.getTickets(user.email);
  let editingTicket: Ticket | null = null;

  function render() {
    tickets = ticketService.getTickets(user.email);
    
    container.innerHTML = `
      <!-- Navigation -->
      <header class="bg-card border-b border-border">
        <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-4">
              <button 
                id="back-btn"
                class="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Back to dashboard"
              >
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
                </svg>
              </button>
              <div class="flex items-center gap-2">
                <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
                <h1 class="text-2xl font-bold text-card-foreground">Tickets</h1>
              </div>
            </div>
            <button 
              id="logout-btn"
              class="px-4 py-2 text-sm font-medium text-destructive hover:text-destructive/80 transition-colors"
              aria-label="Logout"
            >
              Logout
            </button>
          </div>
        </nav>
      </header>

      <!-- Main Content -->
      <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div class="mb-8">
          <h2 class="text-3xl font-bold text-foreground mb-2">Manage Tickets</h2>
          <p class="text-muted-foreground">Create, update, and track your tickets</p>
        </div>

        <!-- Create/Edit Ticket Form -->
        <div class="bg-card rounded-xl shadow-md border border-border p-6 mb-8">
          <h3 class="text-xl font-semibold text-card-foreground mb-4">
            ${editingTicket ? 'Edit Ticket' : 'Create New Ticket'}
          </h3>
          <form id="ticket-form" class="space-y-4" novalidate>
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <!-- Title -->
              <div class="lg:col-span-2">
                <label for="title" class="block text-sm font-medium text-card-foreground mb-2">
                  Title *
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  required
                  value="${editingTicket?.title || ''}"
                  class="w-full px-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent text-foreground transition-all"
                  placeholder="Enter ticket title"
                  aria-label="Ticket title"
                  aria-required="true"
                />
                <p id="title-error" class="mt-1 text-sm text-destructive hidden" role="alert"></p>
              </div>

              <!-- Description -->
              <div class="lg:col-span-2">
                <label for="description" class="block text-sm font-medium text-card-foreground mb-2">
                  Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows="3"
                  class="w-full px-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent text-foreground transition-all resize-none"
                  placeholder="Enter ticket description (optional)"
                  aria-label="Ticket description"
                >${editingTicket?.description || ''}</textarea>
              </div>

              <!-- Status (only for editing) -->
              ${editingTicket ? `
                <div>
                  <label for="status" class="block text-sm font-medium text-card-foreground mb-2">
                    Status
                  </label>
                  <select
                    id="status"
                    name="status"
                    class="w-full px-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent text-foreground transition-all"
                    aria-label="Ticket status"
                  >
                    <option value="open" ${editingTicket.status === 'open' ? 'selected' : ''}>Open</option>
                    <option value="in_progress" ${editingTicket.status === 'in_progress' ? 'selected' : ''}>In Progress</option>
                    <option value="closed" ${editingTicket.status === 'closed' ? 'selected' : ''}>Closed</option>
                  </select>
                </div>
              ` : ''}
            </div>

            <!-- Buttons -->
            <div class="flex gap-3">
              <button
                type="submit"
                class="px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg shadow hover:bg-primary/90 transition-all"
                aria-label="${editingTicket ? 'Update ticket' : 'Create ticket'}"
              >
                ${editingTicket ? 'Update Ticket' : 'Create Ticket'}
              </button>
              ${editingTicket ? `
                <button
                  type="button"
                  id="cancel-edit-btn"
                  class="px-6 py-3 bg-card text-card-foreground font-medium rounded-lg border border-border hover:bg-accent transition-all"
                  aria-label="Cancel editing"
                >
                  Cancel
                </button>
              ` : ''}
            </div>
          </form>
        </div>

        <!-- Tickets List -->
        <div>
          <h3 class="text-xl font-semibold text-foreground mb-4">
            Your Tickets (${tickets.length})
          </h3>
          
          ${tickets.length === 0 ? `
            <div class="bg-card rounded-xl border border-border p-12 text-center">
              <svg class="w-16 h-16 text-muted-foreground mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
              <p class="text-muted-foreground text-lg">No tickets yet. Create your first ticket above!</p>
            </div>
          ` : `
            <div class="grid grid-cols-1 gap-4">
              ${tickets.map((ticket, index) => `
                <div class="bg-card rounded-xl border border-border p-6 card-hover animate-fade-in" style="animation-delay: ${0.05 * index}s">
                  <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div class="flex-1">
                      <div class="flex items-center gap-3 mb-2 flex-wrap">
                        <h4 class="text-lg font-semibold text-card-foreground">${ticket.title}</h4>
                        <span class="px-3 py-1.5 text-xs font-semibold rounded-lg ${getStatusClass(ticket.status)}">
                          ${getStatusLabel(ticket.status)}
                        </span>
                      </div>
                      ${ticket.description ? `
                        <p class="text-muted-foreground text-sm mb-3 leading-relaxed">${ticket.description}</p>
                      ` : ''}
                      <div class="flex items-center gap-2 text-xs text-muted-foreground">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                        </svg>
                        <span>Created ${new Date(ticket.createdAt).toLocaleDateString()} at ${new Date(ticket.createdAt).toLocaleTimeString()}</span>
                      </div>
                    </div>
                    <div class="flex sm:flex-col gap-2">
                      <button
                        class="edit-btn px-4 py-2 text-sm font-medium text-primary hover:bg-primary/10 rounded-lg transition-smooth flex items-center gap-1.5"
                        data-id="${ticket.id}"
                        aria-label="Edit ticket"
                      >
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                        </svg>
                        Edit
                      </button>
                      <button
                        class="delete-btn px-4 py-2 text-sm font-medium text-destructive hover:bg-destructive/10 rounded-lg transition-smooth flex items-center gap-1.5"
                        data-id="${ticket.id}"
                        aria-label="Delete ticket"
                      >
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                        </svg>
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          `}
        </div>
      </main>
    `;

    attachEventListeners();
  }

  function getStatusClass(status: string): string {
    switch (status) {
      case 'open':
        return 'status-open';
      case 'in_progress':
        return 'status-in-progress';
      case 'closed':
        return 'status-closed';
      default:
        return 'status-closed';
    }
  }

  function getStatusLabel(status: string): string {
    switch (status) {
      case 'open':
        return 'Open';
      case 'in_progress':
        return 'In Progress';
      case 'closed':
        return 'Closed';
      default:
        return status;
    }
  }

  function attachEventListeners() {
    const form = container.querySelector('#ticket-form') as HTMLFormElement;
    const titleInput = container.querySelector('#title') as HTMLInputElement;
    const descriptionInput = container.querySelector('#description') as HTMLTextAreaElement;
    const statusInput = container.querySelector('#status') as HTMLSelectElement;
    const backBtn = container.querySelector('#back-btn');
    const logoutBtn = container.querySelector('#logout-btn');
    const cancelEditBtn = container.querySelector('#cancel-edit-btn');
    const editBtns = container.querySelectorAll('.edit-btn');
    const deleteBtns = container.querySelectorAll('.delete-btn');

    // Form submission
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const title = titleInput.value.trim();
      const description = descriptionInput.value.trim();
      const status = statusInput?.value as 'open' | 'in_progress' | 'closed';

      // Clear previous errors
      const errorEl = container.querySelector('#title-error');
      errorEl?.classList.add('hidden');

      // Validate
      if (!title) {
        if (errorEl) {
          errorEl.textContent = 'Title is required';
          errorEl.classList.remove('hidden');
        }
        return;
      }

      if (!user) return;

      if (editingTicket) {
        // Update ticket
        const success = ticketService.updateTicket(editingTicket.id, {
          title,
          description: description || undefined,
          status,
        });

        if (success) {
          showToast('Ticket updated successfully', 'success');
          editingTicket = null;
          render();
        } else {
          showToast('Failed to update ticket', 'error');
        }
      } else {
        // Create ticket
        ticketService.createTicket(user.email, title, description || undefined);
        showToast('Ticket created successfully', 'success');
        render();
      }
    });

    // Cancel edit
    cancelEditBtn?.addEventListener('click', () => {
      editingTicket = null;
      render();
    });

    // Edit buttons
    editBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const id = parseInt((btn as HTMLElement).dataset.id || '0');
        editingTicket = tickets.find(t => t.id === id) || null;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    // Delete buttons
    deleteBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const id = parseInt((btn as HTMLElement).dataset.id || '0');
        const ticket = tickets.find(t => t.id === id);
        
        if (ticket && confirm(`Are you sure you want to delete "${ticket.title}"?`)) {
          const success = ticketService.deleteTicket(id);
          if (success) {
            showToast('Ticket deleted successfully', 'success');
            render();
          } else {
            showToast('Failed to delete ticket', 'error');
          }
        }
      });
    });

    // Navigation
    backBtn?.addEventListener('click', () => router.navigate('/dashboard'));
    logoutBtn?.addEventListener('click', () => {
      authService.logout();
      showToast('Logged out successfully', 'success');
      setTimeout(() => router.navigate('/'), 500);
    });
  }

  render();
  return container;
}
