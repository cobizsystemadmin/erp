import {
  createIcons,
  ChefHat,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  Users,
  Settings,
  FileText,
  Briefcase,
  Bell,
  LogOut,
  Package,
  Menu,
  X,
  Boxes,
  Shield,
  CircleDollarSign,
} from 'lucide';

const navigationItems = [
  {
    id: 'overview',
    label: 'Overview',
    icon: 'layout-dashboard',
    children: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        href: '/dashboard',
        icon: 'layout-dashboard',
        badge: 12,
      },
      {
        id: 'inventory',
        label: 'Inventory',
        href: '/inventory',
        icon: 'boxes',
      },
    ],
  },
  {
    id: 'masters',
    label: 'Masters',
    icon: 'briefcase',
    children: [
      {
        id: 'customers',
        label: 'Customers',
        href: '/customers',
        icon: 'users',
      },
      {
        id: 'products',
        label: 'Products',
        href: '/products',
        icon: 'package',
      },
    ],
  },
  {
    id: 'reports',
    label: 'Reports',
    icon: 'file-text',
    children: [
      {
        id: 'sales-reports',
        label: 'Sales Reports',
        icon: 'file-text',
        children: [
          {
            id: 'monthly-sales',
            label: 'Monthly Sales',
            href: '/reports/monthly-sales',
            badge: 12,
          },
          {
            id: 'annual-sales',
            label: 'Annual Sales',
            href: '/reports/annual-sales',
            badge: 4,
          },
        ],
      },
      {
        id: 'finance-reports',
        label: 'Finance Reports',
        icon: 'circle-dollar-sign',
        children: [
          {
            id: 'profit-loss',
            label: 'Profit & Loss',
            href: '/reports/profit-loss',
          },
          {
            id: 'cash-flow',
            label: 'Cash Flow',
            href: '/reports/cash-flow',
            badge: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'management',
    label: 'Management',
    icon: 'users',
    children: [
      {
        id: 'users',
        label: 'Users',
        href: '/users',
        icon: 'users',
        badge: 8,
      },
      {
        id: 'settings',
        label: 'Settings',
        icon: 'settings',
        children: [
          {
            id: 'general-settings',
            label: 'General',
            href: '/settings/general',
          },
          {
            id: 'security-settings',
            label: 'Security',
            href: '/settings/security',
            icon: 'shield',
            badge: 1,
          },
        ],
      },
    ],
  },
];

function icon(name, className = 'h-[18px] w-[18px]') {
  return `<i data-lucide="${name}" class="${className}"></i>`;
}

function renderBadge(badge) {
  if (!badge) return '';

  return `
    <span class="sidebar-badge flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1.5 text-[10px] font-semibold text-white shadow-sm">
      ${badge}
    </span>
  `;
}

function hasActiveChild(item) {
  if (!item.children) return false;

  return item.children.some((child) => {
    if (child.href && child.href === window.location.pathname) return true;
    return hasActiveChild(child);
  });
}

function renderMenuItem(item, level = 1) {
  const hasChildren = item.children && item.children.length > 0;
  const isActive = item.href && window.location.pathname === item.href;
  const childActive = hasActiveChild(item);

  if (level > 3) return '';

  if (hasChildren) {
    return `
      <div class="menu-item sidebar-menu-group">
        <button
          type="button"
          data-menu-id="${item.id}"
          class="submenu-trigger flex w-full items-center gap-2 rounded-xl transition-all
            ${
              level === 1
                ? 'px-3 py-2 text-[10px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                : 'px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
            }
            ${childActive ? 'text-blue-600 dark:text-blue-400' : ''}
          "
          title="${item.label}"
        >
          ${
            level > 1
              ? `<span class="sidebar-item-icon shrink-0 text-slate-400 dark:text-slate-500">${icon(item.icon || 'circle')}</span>`
              : `<span class="sidebar-section-icon hidden shrink-0 text-slate-400 dark:text-slate-500">${icon(item.icon || 'circle')}</span>`
          }

          <span class="flex-1 text-left truncate sidebar-text-content">
            ${item.label}
          </span>

          <span class="submenu-icon sidebar-menu-chevron transition-transform ${childActive ? 'rotate-90' : ''}">
            ${icon('chevron-right', 'h-3 w-3')}
          </span>
        </button>

        <div class="submenu ${childActive || level === 1 ? '' : 'hidden'}">
          <div class="${
            level === 1
              ? 'mt-1 space-y-1'
              : 'mt-1 ml-4 space-y-1 border-l border-slate-200 dark:border-slate-800 pl-3'
          }">
            ${item.children.map((child) => renderMenuItem(child, level + 1)).join('')}
          </div>
        </div>
      </div>
    `;
  }

  return `
    <a
      href="${item.href}"
      data-link
      data-id="${item.id}"
      title="${item.label}"
      class="group relative flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-all
        ${
          isActive
            ? 'bg-slate-100 dark:bg-slate-800 text-blue-600 dark:text-blue-400'
            : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
        }"
    >
      ${
        isActive
          ? `<span class="sidebar-active-indicator absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-blue-600"></span>`
          : ''
      }

      ${
        item.icon
          ? `<span class="sidebar-item-icon shrink-0 ${
              isActive
                ? 'text-blue-600 dark:text-blue-400'
                : 'text-slate-400 dark:text-slate-500 group-hover:text-slate-700 dark:group-hover:text-slate-300'
            }">
              ${icon(item.icon)}
            </span>`
          : ''
      }

      <span class="flex-1 truncate sidebar-text-content">${item.label}</span>

      ${renderBadge(item.badge)}
    </a>
  `;
}

export const SidebarView = (data = {}) => {
  const {
    companyName = 'COBIZ ERP',
    companyHeader = 'Enterprise System',
    userName = 'John Doe',
    role = 'Administrator',
    email = 'john.doe@example.com',
  } = data;

  const initials = userName
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return `
    <button
      id="mobile-sidebar-open-btn"
      type="button"
      aria-label="Open sidebar"
      class="fixed left-4 top-4 z-40 flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-lg transition-all hover:bg-slate-100 active:scale-[0.98] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 lg:hidden"
    >
      ${icon('menu', 'h-5 w-5')}
    </button>

    <div
      id="sidebar-overlay"
      class="fixed inset-0 z-40 hidden bg-slate-950/50 backdrop-blur-sm lg:hidden"
    ></div>

    <aside
      id="app-sidebar"
      data-collapsed="false"
      class="fixed inset-y-0 left-0 z-50 flex w-72 -translate-x-full flex-col border-r border-slate-200 bg-white shadow-2xl transition-all duration-300 dark:border-slate-800 dark:bg-slate-900 lg:static lg:translate-x-0 lg:shadow-none"
    >
      <button
        id="mobile-sidebar-close-btn"
        type="button"
        aria-label="Close sidebar"
        class="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 transition-all hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white lg:hidden"
      >
        ${icon('x', 'h-5 w-5')}
      </button>

      <button
        type="button"
        id="sidebar-collapse-btn"
        aria-label="Collapse sidebar"
        class="absolute -right-3 top-[8rem] z-30 hidden h-6 w-6 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition-all hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 lg:flex"
      >
        <span id="sidebar-collapse-icon" class="transition-transform duration-300">
          ${icon('chevron-left', 'h-4 w-4')}
        </span>
      </button>

      <div id="sidebar-header" class="flex h-20 items-center border-b border-slate-100 px-6 transition-all dark:border-slate-800">
        <a
          href="/dashboard"
          data-link
          title="${companyName}"
          class="sidebar-brand-link flex min-w-0 items-center gap-3 rounded-xl p-2 -ml-2 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white shadow-lg dark:bg-white dark:text-slate-900">
            ${icon('chef-hat', 'h-5 w-5')}
          </div>

          <div class="sidebar-text-content min-w-0">
            <h1 class="truncate text-sm font-bold text-slate-900 dark:text-white">
              ${companyName}
            </h1>
            <p class="truncate text-[10px] font-medium uppercase tracking-widest text-slate-500 dark:text-slate-400">
              ${companyHeader}
            </p>
          </div>
        </a>
      </div>

      <nav id="sidebar-nav" class="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar transition-all">
        ${navigationItems.map((item) => renderMenuItem(item, 1)).join('')}
      </nav>

      <div id="sidebar-footer" class="relative border-t border-slate-100 p-4 transition-all dark:border-slate-800">
        <div class="sidebar-user-card flex items-center gap-3 rounded-xl bg-slate-50 p-2 transition-all dark:bg-slate-800/50">
          <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-200 font-bold text-slate-700 dark:bg-slate-700 dark:text-slate-200">
            ${initials}
          </div>

          <div class="sidebar-text-content min-w-0 flex-1">
            <p class="truncate text-sm font-semibold text-slate-900 dark:text-white">
              ${userName}
            </p>
            <p class="truncate text-[10px] uppercase tracking-widest text-slate-500 dark:text-slate-400">
              ${role}
            </p>
          </div>

          <button
            id="profile-menu-btn"
            type="button"
            class="sidebar-text-content flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-700 dark:hover:text-white"
            aria-label="Open profile menu"
          >
            ${icon('settings', 'h-5 w-5')}
          </button>
        </div>

        <div
          id="profile-menu"
          class="hidden absolute bottom-20 right-4 z-50 w-64 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900"
        >
          <div class="p-4">
            <h4 class="text-sm font-semibold text-slate-900 dark:text-white">
              ${userName}
            </h4>
            <p class="mt-1 truncate text-sm text-slate-500 dark:text-slate-400">
              ${email}
            </p>
          </div>

          <div class="border-t border-slate-100 dark:border-slate-800"></div>

          <div class="p-2">
            <button type="button" class="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white">
              ${icon('settings', 'h-4 w-4')}
              <span>Settings</span>
            </button>

            <button type="button" class="mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white">
              ${icon('bell', 'h-4 w-4')}
              <span>Notification</span>
            </button>
          </div>

          <div class="border-t border-slate-100 dark:border-slate-800"></div>

          <div class="p-2">
            <button
              id="logout-btn"
              type="button"
              class="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-red-500 transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40"
            >
              ${icon('log-out', 'h-4 w-4')}
              <span>Log out user</span>
            </button>
          </div>
        </div>
      </div>
    </aside>
  `;
};

export const sidebarLayout = () => {
  createIcons({
    icons: {
      ChefHat,
      ChevronLeft,
      ChevronRight,
      LayoutDashboard,
      Users,
      Settings,
      FileText,
      Briefcase,
      Bell,
      LogOut,
      Package,
      Menu,
      X,
      Boxes,
      Shield,
      CircleDollarSign,
    },
  });

  const sidebar = document.getElementById('app-sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  const openBtn = document.getElementById('mobile-sidebar-open-btn');
  const closeBtn = document.getElementById('mobile-sidebar-close-btn');
  const collapseBtn = document.getElementById('sidebar-collapse-btn');
  const collapseIcon = document.getElementById('sidebar-collapse-icon');
  const profileMenuBtn = document.getElementById('profile-menu-btn');
  const profileMenu = document.getElementById('profile-menu');
  const sidebarFooter = document.getElementById('sidebar-footer');
  const sidebarHeader = document.getElementById('sidebar-header');
  const sidebarNav = document.getElementById('sidebar-nav');

  const openMobileSidebar = () => {
    sidebar?.classList.remove('-translate-x-full');
    sidebar?.classList.add('translate-x-0');
    overlay?.classList.remove('hidden');
  };

  const closeMobileSidebar = () => {
    sidebar?.classList.add('-translate-x-full');
    sidebar?.classList.remove('translate-x-0');
    overlay?.classList.add('hidden');
    profileMenu?.classList.add('hidden');
  };

  openBtn?.addEventListener('click', openMobileSidebar);
  closeBtn?.addEventListener('click', closeMobileSidebar);
  overlay?.addEventListener('click', closeMobileSidebar);

  document.querySelectorAll('.submenu-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const submenu = btn.nextElementSibling;
      const icon = btn.querySelector('.submenu-icon');

      submenu?.classList.toggle('hidden');
      icon?.classList.toggle('rotate-90');
    });
  });

  document.querySelectorAll('[data-link]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();

      const href = link.getAttribute('href');
      if (!href) return;

      closeMobileSidebar();

      window.history.pushState(null, '', href);
      window.dispatchEvent(new PopStateEvent('popstate'));
    });
  });

  collapseBtn?.addEventListener('click', () => {
    const isCollapsed = sidebar.dataset.collapsed === 'true';
    const shouldCollapse = !isCollapsed;

    sidebar.dataset.collapsed = String(shouldCollapse);

    sidebar.classList.toggle('lg:w-20', shouldCollapse);
    sidebar.classList.toggle('w-72', !shouldCollapse);

    sidebarHeader?.classList.toggle('lg:px-3', shouldCollapse);
    sidebarHeader?.classList.toggle('px-6', !shouldCollapse);
    sidebarHeader?.classList.toggle('lg:justify-center', shouldCollapse);

    sidebarNav?.classList.toggle('lg:p-2', shouldCollapse);
    sidebarNav?.classList.toggle('p-4', !shouldCollapse);
    sidebarNav?.classList.toggle('lg:space-y-2', shouldCollapse);
    sidebarNav?.classList.toggle('space-y-3', !shouldCollapse);

    sidebarFooter?.classList.toggle('lg:p-2', shouldCollapse);
    sidebarFooter?.classList.toggle('p-4', !shouldCollapse);

    document.querySelectorAll('.sidebar-text-content').forEach((el) => {
      el.classList.toggle('lg:hidden', shouldCollapse);
    });

    document.querySelectorAll('.sidebar-badge').forEach((el) => {
      el.classList.toggle('lg:hidden', shouldCollapse);
    });

    document.querySelectorAll('.sidebar-menu-chevron').forEach((el) => {
      el.classList.toggle('lg:hidden', shouldCollapse);
    });

    document.querySelectorAll('.sidebar-section-icon').forEach((el) => {
      el.classList.toggle('lg:block', shouldCollapse);
    });

    document.querySelectorAll('.submenu').forEach((el) => {
      el.classList.toggle('lg:hidden', shouldCollapse);
    });

    document.querySelectorAll('.submenu-trigger').forEach((el) => {
      el.classList.toggle('lg:justify-center', shouldCollapse);
      el.classList.toggle('lg:px-0', shouldCollapse);
      el.classList.toggle('lg:py-3', shouldCollapse);
    });

    document.querySelectorAll('[data-link]').forEach((el) => {
      el.classList.toggle('lg:justify-center', shouldCollapse);
      el.classList.toggle('lg:px-0', shouldCollapse);
      el.classList.toggle('lg:py-3', shouldCollapse);
    });

    document.querySelectorAll('.sidebar-active-indicator').forEach((el) => {
      el.classList.toggle('lg:hidden', shouldCollapse);
    });

    document.querySelectorAll('.sidebar-user-card').forEach((el) => {
      el.classList.toggle('lg:justify-center', shouldCollapse);
      el.classList.toggle('lg:gap-0', shouldCollapse);
      el.classList.toggle('lg:p-0', shouldCollapse);
      el.classList.toggle('lg:bg-transparent', shouldCollapse);
      el.classList.toggle('lg:dark:bg-transparent', shouldCollapse);
    });

    document.querySelectorAll('.sidebar-brand-link').forEach((el) => {
      el.classList.toggle('lg:justify-center', shouldCollapse);
      el.classList.toggle('lg:p-0', shouldCollapse);
      el.classList.toggle('lg:m-0', shouldCollapse);
      el.classList.toggle('lg:w-full', shouldCollapse);
    });

    collapseIcon?.classList.toggle('rotate-180', shouldCollapse);
    profileMenu?.classList.add('hidden');
  });

  profileMenuBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    profileMenu?.classList.toggle('hidden');
  });

  document.addEventListener('click', (e) => {
    if (
      profileMenu &&
      profileMenuBtn &&
      !profileMenu.contains(e.target) &&
      !profileMenuBtn.contains(e.target)
    ) {
      profileMenu.classList.add('hidden');
    }
  });

  document.getElementById('logout-btn')?.addEventListener('click', () => {
    console.log('Logging out...');
  });
};