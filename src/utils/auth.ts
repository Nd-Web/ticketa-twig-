// Authentication utilities using localStorage
export interface User {
  email: string;
  fullName: string;
  createdAt: number;
}

export interface Session {
  userEmail: string;
  token: string;
}

export const authService = {
  signup(fullName: string, email: string, password: string): boolean {
    const users = this.getUsers();
    
    // Check if user already exists
    if (users.find(u => u.email === email)) {
      return false;
    }

    const newUser: User = {
      email,
      fullName,
      createdAt: Date.now(),
    };

    users.push(newUser);
    localStorage.setItem('ticketapp_users', JSON.stringify(users));
    return true;
  },

  login(email: string, password: string): boolean {
    const users = this.getUsers();
    const user = users.find(u => u.email === email);

    if (!user) {
      return false;
    }

    // Create session
    const session: Session = {
      userEmail: email,
      token: this.generateToken(),
    };

    localStorage.setItem('ticketapp_session', JSON.stringify(session));
    return true;
  },

  logout() {
    localStorage.removeItem('ticketapp_session');
  },

  getCurrentUser(): User | null {
    const session = this.getSession();
    if (!session) return null;

    const users = this.getUsers();
    return users.find(u => u.email === session.userEmail) || null;
  },

  isAuthenticated(): boolean {
    return !!this.getSession();
  },

  getSession(): Session | null {
    const sessionStr = localStorage.getItem('ticketapp_session');
    if (!sessionStr) return null;
    return JSON.parse(sessionStr);
  },

  getUsers(): User[] {
    const usersStr = localStorage.getItem('ticketapp_users');
    return usersStr ? JSON.parse(usersStr) : [];
  },

  generateToken(): string {
    return Math.random().toString(36).substr(2) + Date.now().toString(36);
  },
};
