// Ticket management using localStorage
export interface Ticket {
  id: number;
  title: string;
  description?: string;
  status: 'open' | 'in_progress' | 'closed';
  createdAt: number;
  userEmail: string;
}

export const ticketService = {
  getTickets(userEmail: string): Ticket[] {
    const ticketsStr = localStorage.getItem('ticketapp_tickets');
    const allTickets: Ticket[] = ticketsStr ? JSON.parse(ticketsStr) : [];
    return allTickets.filter(t => t.userEmail === userEmail);
  },

  createTicket(userEmail: string, title: string, description?: string): Ticket {
    const tickets = this.getAllTickets();
    const newId = tickets.length > 0 ? Math.max(...tickets.map(t => t.id)) + 1 : 1;

    const newTicket: Ticket = {
      id: newId,
      title,
      description,
      status: 'open',
      createdAt: Date.now(),
      userEmail,
    };

    tickets.push(newTicket);
    this.saveTickets(tickets);
    return newTicket;
  },

  updateTicket(id: number, updates: Partial<Ticket>): boolean {
    const tickets = this.getAllTickets();
    const index = tickets.findIndex(t => t.id === id);
    
    if (index === -1) return false;

    tickets[index] = { ...tickets[index], ...updates };
    this.saveTickets(tickets);
    return true;
  },

  deleteTicket(id: number): boolean {
    const tickets = this.getAllTickets();
    const filtered = tickets.filter(t => t.id !== id);
    
    if (filtered.length === tickets.length) return false;

    this.saveTickets(filtered);
    return true;
  },

  getStats(userEmail: string) {
    const tickets = this.getTickets(userEmail);
    return {
      total: tickets.length,
      open: tickets.filter(t => t.status === 'open').length,
      inProgress: tickets.filter(t => t.status === 'in_progress').length,
      closed: tickets.filter(t => t.status === 'closed').length,
    };
  },

  getAllTickets(): Ticket[] {
    const ticketsStr = localStorage.getItem('ticketapp_tickets');
    return ticketsStr ? JSON.parse(ticketsStr) : [];
  },

  saveTickets(tickets: Ticket[]) {
    localStorage.setItem('ticketapp_tickets', JSON.stringify(tickets));
  },
};
