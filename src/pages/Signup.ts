import { router } from '../utils/router';
import { authService } from '../utils/auth';
import { showToast } from '../utils/toast';

export function SignupPage(): HTMLElement {
  const container = document.createElement('div');
  container.className = 'min-h-screen bg-background flex items-center justify-center p-4';

  container.innerHTML = `
    <div class="w-full max-w-md">
      <!-- Back Button -->
      <button 
        id="back-btn"
        class="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
        aria-label="Back to home"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
        </svg>
        <span>Back</span>
      </button>

      <!-- Signup Card -->
      <div class="bg-card rounded-xl shadow-xl border border-border p-8">
        <div class="flex items-center gap-2 mb-6">
          <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
          </svg>
          <h1 class="text-3xl font-bold text-card-foreground">Create Account</h1>
        </div>

        <form id="signup-form" class="space-y-6" novalidate>
          <!-- Full Name Field -->
          <div>
            <label for="fullName" class="block text-sm font-medium text-card-foreground mb-2">
              Full Name
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              required
              class="w-full px-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent text-foreground transition-all"
              placeholder="John Doe"
              aria-label="Full name"
              aria-required="true"
            />
            <p id="fullName-error" class="mt-1 text-sm text-destructive hidden" role="alert"></p>
          </div>

          <!-- Email Field -->
          <div>
            <label for="email" class="block text-sm font-medium text-card-foreground mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              class="w-full px-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent text-foreground transition-all"
              placeholder="you@example.com"
              aria-label="Email address"
              aria-required="true"
            />
            <p id="email-error" class="mt-1 text-sm text-destructive hidden" role="alert"></p>
          </div>

          <!-- Password Field -->
          <div>
            <label for="password" class="block text-sm font-medium text-card-foreground mb-2">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              required
              class="w-full px-4 py-3 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent text-foreground transition-all"
              placeholder="••••••••"
              aria-label="Password"
              aria-required="true"
            />
            <p id="password-error" class="mt-1 text-sm text-destructive hidden" role="alert"></p>
          </div>

          <!-- Submit Button -->
          <button
            type="submit"
            class="w-full px-4 py-3 bg-primary text-primary-foreground font-semibold rounded-lg shadow hover:bg-primary/90 transition-all focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            aria-label="Create your account"
          >
            Sign Up
          </button>
        </form>

        <!-- Login Link -->
        <div class="mt-6 text-center">
          <p class="text-sm text-muted-foreground">
            Already have an account?
            <button 
              id="login-link"
              class="text-primary hover:text-primary/80 font-medium transition-colors"
              aria-label="Login to existing account"
            >
              Login
            </button>
          </p>
        </div>
      </div>
    </div>
  `;

  // Event listeners
  const form = container.querySelector('#signup-form') as HTMLFormElement;
  const fullNameInput = container.querySelector('#fullName') as HTMLInputElement;
  const emailInput = container.querySelector('#email') as HTMLInputElement;
  const passwordInput = container.querySelector('#password') as HTMLInputElement;
  const backBtn = container.querySelector('#back-btn');
  const loginLink = container.querySelector('#login-link');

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
  fullNameInput.addEventListener('blur', () => {
    if (fullNameInput.value && fullNameInput.value.length < 2) {
      showError('fullName', 'Name must be at least 2 characters');
    } else {
      clearError('fullName');
    }
  });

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
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const fullName = fullNameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    // Clear previous errors
    clearError('fullName');
    clearError('email');
    clearError('password');

    // Validate
    let hasErrors = false;

    if (!fullName) {
      showError('fullName', 'Full name is required');
      hasErrors = true;
    } else if (fullName.length < 2) {
      showError('fullName', 'Name must be at least 2 characters');
      hasErrors = true;
    }

    if (!email) {
      showError('email', 'Email is required');
      hasErrors = true;
    } else if (!validateEmail(email)) {
      showError('email', 'Please enter a valid email address');
      hasErrors = true;
    }

    if (!password) {
      showError('password', 'Password is required');
      hasErrors = true;
    } else if (password.length < 6) {
      showError('password', 'Password must be at least 6 characters');
      hasErrors = true;
    }

    if (hasErrors) return;

    // Attempt signup
    const success = authService.signup(fullName, email, password);
    
    if (success) {
      showToast('Account created successfully!', 'success');
      setTimeout(() => router.navigate('/auth/login'), 1000);
    } else {
      showToast('Email already exists', 'error');
    }
  });

  backBtn?.addEventListener('click', () => router.navigate('/'));
  loginLink?.addEventListener('click', () => router.navigate('/auth/login'));

  return container;
}
