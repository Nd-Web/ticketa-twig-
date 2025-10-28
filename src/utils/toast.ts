// Enhanced toast notification system with improved animations
export type ToastType = 'success' | 'error' | 'info' | 'warning';

export function showToast(message: string, type: ToastType = 'info', duration: number = 3000) {
  // Remove existing toasts
  const existingToast = document.querySelector('.toast-notification');
  if (existingToast) {
    existingToast.classList.add('opacity-0', '-translate-y-4');
    setTimeout(() => existingToast.remove(), 200);
  }

  const toast = document.createElement('div');
  toast.className = 'toast-notification fixed top-4 right-4 z-50 animate-slide-up';
  toast.setAttribute('role', 'alert');
  toast.setAttribute('aria-live', 'polite');
  
  const config = {
    success: {
      bgColor: 'bg-green-600',
      icon: '<svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>',
      label: 'Success'
    },
    error: {
      bgColor: 'bg-red-600',
      icon: '<svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>',
      label: 'Error'
    },
    warning: {
      bgColor: 'bg-amber-600',
      icon: '<svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>',
      label: 'Warning'
    },
    info: {
      bgColor: 'bg-primary',
      icon: '<svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>',
      label: 'Info'
    }
  };

  const settings = config[type];

  toast.innerHTML = `
    <div class="${settings.bgColor} text-white px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3 min-w-[300px] max-w-md transition-smooth">
      ${settings.icon}
      <div class="flex-1">
        <p class="text-sm font-semibold mb-0.5" aria-label="${settings.label}">${settings.label}</p>
        <p class="text-sm opacity-95">${message}</p>
      </div>
      <button 
        class="ml-2 hover:bg-white/20 rounded-md p-1 transition-colors focus:outline-none focus:ring-2 focus:ring-white/50"
        aria-label="Dismiss notification"
        onclick="this.closest('.toast-notification').remove()"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
        </svg>
      </button>
    </div>
  `;

  document.body.appendChild(toast);

  // Auto-dismiss after duration
  const timeoutId = setTimeout(() => {
    dismissToast(toast);
  }, duration);

  // Store timeout ID for manual dismissal
  (toast as any)._timeoutId = timeoutId;
}

function dismissToast(toast: HTMLElement) {
  toast.style.opacity = '0';
  toast.style.transform = 'translateY(-20px)';
  toast.style.transition = 'all 0.3s ease-out';
  setTimeout(() => {
    if ((toast as any)._timeoutId) {
      clearTimeout((toast as any)._timeoutId);
    }
    toast.remove();
  }, 300);
}
