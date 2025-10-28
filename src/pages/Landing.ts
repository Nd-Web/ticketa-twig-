import { router } from '../utils/router';

export function LandingPage(): HTMLElement {
  const container = document.createElement('div');
  container.className = 'min-h-screen bg-background page-transition';

  container.innerHTML = `
    <!-- Hero Section with Wave Background -->
    <div class="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-background min-h-screen">
      <!-- Decorative Circles -->
      <div class="absolute top-20 right-10 w-64 h-64 bg-primary/10 rounded-full gradient-blur animate-pulse"></div>
      <div class="absolute bottom-20 left-10 w-80 h-80 bg-primary/5 rounded-full gradient-blur animate-pulse" style="animation-delay: 1s"></div>
      <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/20 rounded-full gradient-blur animate-pulse" style="animation-delay: 0.5s"></div>

      <!-- Navigation -->
      <header class="relative z-10">
        <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
              <h1 class="text-2xl font-bold text-foreground">Ticketa</h1>
            </div>
            <button 
              id="login-nav-btn"
              class="px-4 py-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
              aria-label="Login"
            >
              Login
            </button>
          </div>
        </nav>
      </header>

      <!-- Hero Content -->
      <main class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
        <div class="text-center space-y-8">
          <h2 class="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground tracking-tight animate-fade-in">
            Manage Tickets
            <br />
            <span class="text-primary bg-clip-text">Effortlessly</span>
          </h2>
          
          <p class="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto animate-fade-in" style="animation-delay: 0.2s">
            Streamline your workflow with our intuitive ticket management system. 
            Create, track, and resolve tickets with ease.
          </p>

          <div class="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8 animate-fade-in" style="animation-delay: 0.4s">
            <button 
              id="get-started-btn"
              class="px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-xl shadow-lg hover:shadow-xl btn-hover-lift transition-smooth flex items-center gap-2 group"
              aria-label="Get started with Ticketa"
            >
              <span>Get Started</span>
              <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </button>
            <button 
              id="login-btn"
              class="px-8 py-4 bg-card text-card-foreground font-semibold rounded-xl border-2 border-border hover:border-primary hover:bg-primary/5 transition-smooth"
              aria-label="Login to your account"
            >
              Login
            </button>
            <a 
              href="/source.zip"
              download="ticketa-source-code.zip"
              class="px-8 py-4 bg-accent text-accent-foreground font-semibold rounded-xl shadow-md hover:shadow-lg btn-hover-lift transition-smooth flex items-center gap-2 group"
              aria-label="Download source code"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
              </svg>
              <span>Download Source</span>
            </a>
          </div>
        </div>

        <!-- Feature Cards -->
        <div class="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="bg-card rounded-xl p-8 shadow-md border border-border card-hover animate-fade-in group" style="animation-delay: 0.6s">
            <div class="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <svg class="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-card-foreground mb-3">Create Tickets</h3>
            <p class="text-muted-foreground leading-relaxed">Quickly create and organize tickets with detailed descriptions and status tracking.</p>
          </div>

          <div class="bg-card rounded-xl p-8 shadow-md border border-border card-hover animate-fade-in group" style="animation-delay: 0.8s">
            <div class="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <svg class="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-card-foreground mb-3">Track Progress</h3>
            <p class="text-muted-foreground leading-relaxed">Monitor ticket status from open to in progress to closed with visual indicators.</p>
          </div>

          <div class="bg-card rounded-xl p-8 shadow-md border border-border card-hover animate-fade-in group" style="animation-delay: 1s">
            <div class="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <svg class="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-card-foreground mb-3">Stay Productive</h3>
            <p class="text-muted-foreground leading-relaxed">Focus on what matters with an intuitive interface and efficient workflow.</p>
          </div>
        </div>
      </main>

      <!-- Wave SVG -->
      <div class="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto">
          <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="hsl(var(--background))"/>
        </svg>
      </div>
    </div>

    <!-- Footer -->
    <footer class="bg-background border-t border-border">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="text-center text-muted-foreground text-sm">
          <p>&copy; 2025 Ticketa. Built with modern web technologies.</p>
        </div>
      </div>
    </footer>
  `;

  // Event listeners
  const loginNavBtn = container.querySelector('#login-nav-btn');
  const loginBtn = container.querySelector('#login-btn');
  const getStartedBtn = container.querySelector('#get-started-btn');

  loginNavBtn?.addEventListener('click', () => router.navigate('/auth/login'));
  loginBtn?.addEventListener('click', () => router.navigate('/auth/login'));
  getStartedBtn?.addEventListener('click', () => router.navigate('/auth/signup'));

  return container;
}
