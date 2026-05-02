export const LoginView = ({
	label = "Email address",
	placeholder = "name@company.com",
	inputType = "email",
	autocomplete = "email",
} = {}) => `
		
		<div class="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-4 transition-colors duration-300">
			<div class="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl rounded-2xl overflow-hidden">
			
			<div class="p-8">
				<div class="text-center mb-8">
					<div class="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-slate-900 dark:bg-white text-xl font-black text-white dark:text-slate-900">C</div>

					<h1 class="text-2xl font-bold text-slate-900 dark:text-white mb-2">
						Welcome Back
					</h1>

					<p class="text-sm text-slate-500 dark:text-slate-400">
						Sign in to continue to COBIZ ERP
					</p>
				</div>

				<div id="login-alert" class="mb-6 hidden p-3 rounded-lg bg-red-50 border border-red-200 dark:bg-red-900/20 dark:border-red-800">
					<p id="login-alert-text" class="text-xs text-red-600 dark:text-red-400 text-center font-medium"></p>
				</div>

				<form id="login-form" novalidate class="space-y-5">
					<div>
						<label for="identifier" class="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
						${label}
						</label>

						<input
						type="${inputType}"
						id="identifier"
						name="identifier"
						tabindex="1"
						placeholder="${placeholder}"
						autocomplete="${autocomplete}"
						class="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-slate-900 dark:focus:ring-slate-400 outline-none transition-all"
						>

						<span id="identifier-error" class="mt-2 hidden items-center gap-2 text-xs text-red-500 font-medium">
						<span id="identifier-error-text"></span>
						</span>
					</div>

				<div>
					<div class="flex justify-between mb-2">
					<label for="password" class="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
						Password
					</label>

					<a href="/forgot-password" class="text-xs font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white">
						Forgot Password?
					</a>
					</div>

					<div class="relative">
					<input
						type="password"
						id="password"
						name="password"
						tabindex="2"
						placeholder="••••••••"
						autocomplete="current-password"
						class="w-full px-4 py-3 pr-12 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-slate-900 dark:focus:ring-slate-400 outline-none transition-all"
					>

						<button
						type="button"
						id="toggle-password"
						class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
						>
						<i id="toggle-password-icon" data-lucide="eye" class="h-5 w-5"></i>
						</button>
					</div>

					<span id="password-error" class="mt-2 hidden items-center gap-2 text-xs text-red-500 font-medium">
					<span id="password-error-text"></span>
					</span>
				</div>

				<button
					type="submit"
					id="login-btn"
					tabindex="3"
					class="w-full py-3 px-4 bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-semibold rounded-xl hover:bg-slate-800 dark:hover:bg-slate-100 transition-all active:scale-[0.98]"
				>
					Sign In
				</button>
				</form>
			</div>

			<div class="bg-slate-50 dark:bg-slate-800/50 px-8 py-4 border-t border-slate-100 dark:border-slate-800 text-center">
				<p class="text-xs text-slate-400 dark:text-slate-500">
				New to COBIZ ERP?
				<a href="mailto:it@yourcompany.com" class="text-slate-900 dark:text-white font-semibold hover:underline">
					Contact IT
				</a>
				</p>
			</div>
			</div>
		</div>
	`;
