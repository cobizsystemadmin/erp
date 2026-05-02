import { authService } from '@/auth/authService.js';
import { authState } from '@/auth/authState.js';
import { router } from '@/app/router.js';
import { authConfig, safeText } from '@/configs/authConfig.js';
import { validateEmail, validatePassword, validateUsername, validateUsernameOrEmail, runValidations } from '@/utils/validators.js';
import { renderRoot } from '@/utils/layoutService.js';
import { LoginView } from '@/auth/user/layouts/loginLayout.js';
import { createIcons, Eye, EyeOff } from 'lucide';

const identifierValidators = {
    email: validateEmail,
    username: validateUsername,
    usernameOrEmail: validateUsernameOrEmail,
};

export const renderLogin = () => {
  const mode = authConfig.loginIdentifier || 'email';
  const label = authConfig.labels?.[mode] || 'Email address';
  const placeholder = authConfig.placeholders?.[mode] || 'name@company.com';
  const inputType = mode === 'email' ? 'email' : 'text';
  const autocomplete = mode === 'email' ? 'email' : 'username';

  const html = LoginView({
    label,
    placeholder,
    inputType,
    autocomplete,
  });

  renderRoot(html);

  createIcons({
    icons: {
      Eye,
      EyeOff,
    },
  });

  LoginPageLogic.mount();

  return null;
};

// LOGIC OBJECT (Your provided JS logging and validation)
const LoginPageLogic = {
    mount() {
        this.bindSubmit();
        this.bindPasswordToggle();
        this.bindInlineValidation();
        this.focusFirstField();
    },

    focusFirstField() {
        const identifierEl = document.getElementById('identifier');
        if (identifierEl) setTimeout(() => identifierEl.focus(), 50);
    },

    bindSubmit() {
        const form = document.getElementById('login-form');
        form?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSubmit();
        });
    },

    async handleSubmit() {
        this.clearErrors();
        const mode = authConfig.loginIdentifier || 'email';
        const identifier = document.getElementById('identifier')?.value.trim() || '';
        const password = document.getElementById('password')?.value || '';

        const identifierValidator = identifierValidators[mode] || validateEmail;
        const errors = runValidations(
            { identifier: identifierValidator, password: validatePassword },
            { identifier, password },
        );

        if (Object.keys(errors).length > 0) {
            this.showFieldErrors(errors);
            return;
        }

        this.setLoading(true);

        try {
            const data = await authService.loginUser({ identifier, password, loginType: mode });
            authState.setUser(data.user);
            router.navigate('/dashboard'); // Use router.navigate to match your router file
        } catch (err) {
            this.showAlert(this.sanitizeErrorMessage(err));
            this.setLoading(false);
        }
    },

    // ... Rest of your helper functions (setLoading, showAlert, clearErrors, sanitizeErrorMessage) remain the same ...
    // Note: Ensure showAlert matches the new slate-based IDs
    showAlert(message) {
        const alert = document.getElementById('login-alert');
        const textEl = document.getElementById('login-alert-text');
        if (alert && textEl) {
            safeText(textEl, message);
            alert.style.display = 'block';
        }
    },

    showFieldErrors(errors) {
        for (const [field, message] of Object.entries(errors)) {
            const inputEl = document.getElementById(field);
            const errorEl = document.getElementById(`${field}-error`);
            const textEl = document.getElementById(`${field}-error-text`);

            if (inputEl) inputEl.classList.add('border-red-500', 'ring-red-500/20');
            if (errorEl) errorEl.style.display = 'flex';
            if (textEl) safeText(textEl, message);
        }
    },

    clearErrors() {
        const alert = document.getElementById('login-alert');
        if (alert) alert.style.display = 'none';
        ['identifier', 'password'].forEach(field => {
            const el = document.getElementById(field);
            el?.classList.remove('border-red-500', 'ring-red-500/20');
            const errEl = document.getElementById(`${field}-error`);
            if (errEl) errEl.style.display = 'none';
        });
    },

    bindInlineValidation() {
        ['identifier', 'password'].forEach(field => {
            document.getElementById(field)?.addEventListener('input', () => this.clearErrors());
        });
    },

    bindPasswordToggle() {
    const btn = document.getElementById('toggle-password');
    const input = document.getElementById('password');
    const icon = document.getElementById('toggle-password-icon');

    btn?.addEventListener('click', () => {
        const isPassword = input.type === 'password';

        input.type = isPassword ? 'text' : 'password';

        if (icon) {
        icon.setAttribute('data-lucide', isPassword ? 'eye-off' : 'eye');
        createIcons({
            icons: {
                Eye,
                EyeOff,
            },
            }); // re-render icon
        }
    });
    },

    sanitizeErrorMessage(err) {
        if (!err.status || err.status === 0) return 'Unable to connect to server.';
        if (err.status === 401) return 'Invalid credentials. Please try again.';
        return err.message || 'Login failed.';
    },

    setLoading(isLoading) {
        const btn = document.getElementById('login-btn');
        if (btn) {
            btn.disabled = isLoading;
            btn.innerHTML = isLoading ? 'Authenticating...' : 'Sign In';
            btn.style.opacity = isLoading ? '0.7' : '1';
        }
    }
};