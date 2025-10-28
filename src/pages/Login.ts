import { router } from '../utils/router';
import { authService } from '../utils/auth';
import { showToast } from '../utils/toast';

export function LoginPage(): HTMLElement {
  const container = document.createElement('div');
  container.className = 'min-h-screen bg-background flex items-center justify-center p-4 page-transition';

  container.innerHTML = `
    <div class="w-full max-w-md animate-scale-in">
      <!-- Back Button -->
      <button 
        id="back-btn"
        class="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-smooth focus:outline-none"
        aria-label="Back to home"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
        </svg>
        <span>Back</span>
      </button>

      <!-- Login Card -->
      <div class="bg-card rounded-xl shadow-xl border border-border p-8 card-hover">
        <div class="flex items-center gap-3 mb-6">
          <svg class="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
          </svg>
          <div>
            <h1 class="text-3xl font-bold text-card-foreground">Login</h1>
            <p class="text-sm text-muted-foreground">Welcome back to Ticketa</p>
          </div>
        </div>

        <form id="login-form" class="space-y-6" novalidate>
          <!-- Email Field -->
          <div>
            <label for="email" class="block text-sm font-medium text-card-foreground mb-2">
              Email <span class="text-destructive">*</span>
            </label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg class="w-5 h-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"></path>
                </svg>
              </div>
              <input
                type="email"
                id="email"
                name="email"
                required
                autocomplete="email"
                class="w-full pl-10 pr-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent text-foreground transition-smooth"
                placeholder="you@example.com"
                aria-label="Email address"
                aria-required="true"
                aria-describedby="email-error"
              />
            </div>
            <p id="email-error" class="mt-1.5 text-sm text-destructive hidden animate-fade-in" role="alert"></p>
          </div>

          <!-- Password Field -->
          <div>
            <label for="password" class="block text-sm font-medium text-card-foreground mb-2">
              Password <span class="text-destructive">*</span>
            </label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg class="w-5 h-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                </svg>
              </div>
              <input
                type="password"
                id="password"
                name="password"
                required
                autocomplete="current-password"
                class="w-full pl-10 pr-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent text-foreground transition-smooth"
                placeholder="••••••••"
                aria-label="Password"
                aria-required="true"
                aria-describedby="password-error"
              />
            </div>
            <p id="password-error" class="mt-1.5 text-sm text-destructive hidden animate-fade-in" role="alert"></p>
          </div>

          <!-- Submit Button -->
          <button
            type="submit"
            id="submit-btn"
            class="w-full px-4 py-3.5 bg-primary text-primary-foreground font-semibold rounded-lg shadow-md hover:shadow-lg btn-hover-lift focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transition-smooth disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            aria-label="Login to your account"
          >
            <span id="submit-text">Login</span>
            <span id="submit-loading" class="hidden">
              <span class="inline-block spinner mr-2"></span>
              Logging in...
            </span>
          </button>
        </form>

        <!-- Sign Up Link -->
        <div class="mt-6 text-center">
          <p class="text-sm text-muted-foreground">
            Don't have an account?
            <button 
              id="signup-link"
              class="text-primary hover:text-primary/80 font-medium transition-colors"
              aria-label="Sign up for a new account"
            >
              Sign up
            </button>
          </p>
        </div>
      </div>
    </div>
  `;

  // Event listeners
  const form = container.querySelector('#login-form') as HTMLFormElement;
  const emailInput = container.querySelector('#email') as HTMLInputElement;
  const passwordInput = container.querySelector('#password') as HTMLInputElement;
  const backBtn = container.querySelector('#back-btn');
  const signupLink = container.querySelector('#signup-link');

  // Validation functions
  function validateEmail(email: string): boolean {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  function showError(inputId: string, message: string) {
    const errorEl = container.querySelector(`#${inputId}-error`);
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.remove('hidden');
    }
  }

  function clearError(inputId: string) {
    const errorEl = container.querySelector(`#${inputId}-error`);
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.classList.add('hidden');
    }
  }

  // Input validation on blur
  emailInput.addEventListener('blur', () => {
    if (emailInput.value && !validateEmail(emailInput.value)) {
      showError('email', 'Please enter a valid email address');
    } else {
      clearError('email');
    }
  });

  passwordInput.addEventListener('blur', () => {
    if (passwordInput.value && passwordInput.value.length < 6) {
      showError('password', 'Password must be at least 6 characters');
    } else {
      clearError('password');
    }
  });

  // Form submission
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const submitBtn = container.querySelector('#submit-btn') as HTMLButtonElement;
    const submitText = container.querySelector('#submit-text') as HTMLSpanElement;
    const submitLoading = container.querySelector('#submit-loading') as HTMLSpanElement;

    // Clear previous errors
    clearError('email');
    clearError('password');

    // Validate
    let hasErrors = false;

    if (!email) {
      showError('email', 'Email is required');
      hasErrors = true;
      emailInput.focus();
    } else if (!validateEmail(email)) {
      showError('email', 'Please enter a valid email address');
      hasErrors = true;
      emailInput.focus();
    }

    if (!password) {
      showError('password', 'Password is required');
      hasErrors = true;
      if (!hasErrors) passwordInput.focus();
    } else if (password.length < 6) {
      showError('password', 'Password must be at least 6 characters');
      hasErrors = true;
      if (!hasErrors) passwordInput.focus();
    }

    if (hasErrors) return;

    // Show loading state
    submitBtn.disabled = true;
    submitText.classList.add('hidden');
    submitLoading.classList.remove('hidden');

    // Simulate async login (add slight delay for better UX)
    await new Promise(resolve => setTimeout(resolve, 800));

    // Attempt login
    const success = authService.login(email, password);
    
    // Reset button state
    submitBtn.disabled = false;
    submitText.classList.remove('hidden');
    submitLoading.classList.add('hidden');
    
    if (success) {
      showToast('Login successful! Redirecting...', 'success');
      emailInput.value = '';
      passwordInput.value = '';
      setTimeout(() => router.navigate('/dashboard'), 800);
    } else {
      showToast('Invalid email or password', 'error');
      passwordInput.value = '';
      passwordInput.focus();
    }
  });

  backBtn?.addEventListener('click', () => router.navigate('/'));
  signupLink?.addEventListener('click', () => router.navigate('/auth/signup'));

  return container;
}
