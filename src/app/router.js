import { authState } from '@/auth/authState.js';
import { renderRoot, renderError } from '@/utils/layoutService.js';
import { requireAuth, requireGuest, requireRole } from '@/auth/authGuard.js';
import { sidebarLayout, SidebarView } from '@/layouts/sidebarLayout.js';

export const ROUTES = [
	{
		path: '/',
		redirect: '/dashboard',
	},
	{
		path: '/dashboard',
		render: () => `<h1 class="text-2xl font-bold text-slate-900 dark:text-white">Dashboard</h1>`,
		guards: [requireAuth],
		layout: [sidebarLayout],
	},
	{
		path: '/login',
		page: () => import('@/auth/user/service/renderLogin.js').then((m) => m.renderLogin),
		guards: [requireGuest],
		layout: [],
	},
	{
		path: '/inventory',
		render: () => `<h1 class="text-2xl font-bold text-slate-900 dark:text-white">Inventory Management</h1>`,
		guards: [requireAuth],
		layout: [sidebarLayout],
	},
	{
		path: '/customers/new',
		page: () => import('@/models/sales/setup/layouts/newCustomer.js').then((m) => m.NewCustomer),
		guards: [requireAuth],
		layout: [sidebarLayout],
	},
	{
		path: '/admin/payroll',
		render: () => `<h1 class="text-2xl font-bold text-slate-900 dark:text-white">Payroll</h1>`,
		guards: [requireAuth, () => requireRole('admin')],
		layout: [sidebarLayout],
	},
];

export const router = {
	init() {
		window.addEventListener('popstate', () => this.handleAppRoute());
		this.handleAppRoute();
	},

	navigate(path) {
		window.history.pushState(null, '', path);
		this.handleAppRoute();
	},

	getCurrentPath() {
		return window.location.pathname || '/';
	},

	matchRoute(path) {
		return ROUTES.find((route) => route.path === path);
	},

	async waitForAuthInit() {
		if (authState.isInitialized()) return;

		renderRoot(`
			<div class="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-slate-950">
				<div class="h-12 w-12 animate-spin rounded-full border-b-2 border-blue-600"></div>
			</div>
		`);

		await new Promise((resolve) => {
			const unsubscribe = authState.subscribe(() => {
				if (authState.isInitialized()) {
				unsubscribe();
				resolve();
				}
			});
		});
	},

	async handleAppRoute() {
		await this.waitForAuthInit();

		const path = this.getCurrentPath();
		const route = this.matchRoute(path);

		if (!route) {
			renderError(404);
			return;
		}

		if (route.redirect) {
			this.navigate(route.redirect);
			return;
		}

		if (route.guards && Array.isArray(route.guards)) {
			for (const guard of route.guards) {
				const result = guard();

				if (!result) continue;

				if (result.redirect) {
				this.navigate(result.redirect);
				return;
				}

				if (result.error) {
				renderError(result.error);
				return;
				}
			}
		}

		try {
			let pageContent = '';

			if (route.page) {
				const renderFunc = await route.page();
				const result = await renderFunc();

				if (result === null || result === undefined) {
					return;
				}

				pageContent = result;
			}
			
			else if (route.render) {
				pageContent = await route.render();
			}

			const usesSidebar =
				route.layout &&
				Array.isArray(route.layout) &&
				route.layout.includes(sidebarLayout);

			if (usesSidebar) {

				const sidebarHtml = SidebarView({
					companyName: 'COBIZ ERP',
					companyHeader: 'Enterprise System',
					userName: 'John Doe',
					role: 'Administrator',
					email: 'john.doe@example.com',
				});

				renderRoot(`
					<div class="min-h-screen bg-slate-50 dark:bg-slate-950 lg:flex">
						${sidebarHtml}

						<div class="flex min-w-0 flex-1 flex-col">
						<main id="main-content" class="min-h-screen p-6 pt-20 lg:pt-6">
							${pageContent}
						</main>
						</div>
					</div>
				`);

				sidebarLayout();
			} else {
				renderRoot(`
					<main id="main-content" class="min-h-screen bg-slate-50 p-6 dark:bg-slate-950">
						${pageContent}
					</main>
				`);
			}

			window.scrollTo({ top: 0, behavior: 'instant' });
		} catch (err) {
			renderError(500);
		}
	},
};

window.router = router;