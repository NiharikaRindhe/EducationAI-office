import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar, NavItem } from '../../components/shared/Sidebar';
import { TopBar } from '../../components/shared/TopBar';
import { useAuth } from '../../context/AuthContext';

export const SuperAdminLayout: React.FC = () => {
  const location = useLocation();
  const { user } = useAuth();
  const isSimQa = location.pathname.includes('/sim-qa');

  // Cross-school student browsing stays off the nav. Support lookup (#2) is
  // the replacement: one school + a search term, audited, no XP dump.
  const navItems: NavItem[] = [
    { href: '/super-admin/overview', label: 'Overview', iconName: 'dashboard' },
    { href: '/super-admin/schools', label: 'Schools', iconName: 'apartment' },
    { href: '/super-admin/content', label: 'Content Portal', iconName: 'upload_file' },
    { href: '/super-admin/sim-qa', label: 'Test simulations', iconName: 'science' },
    { href: '/super-admin/ai-console', label: 'AI Console', iconName: 'smart_toy' },
    { href: '/super-admin/tickets', label: 'Support Tickets', iconName: 'confirmation_number' },
    { href: '/super-admin/support', label: 'Support Lookup', iconName: 'search' },
    { href: '/super-admin/audit-log', label: 'Audit Log', iconName: 'history' },
  ];

  return (
    <div className={`flex bg-slate-50/50 ${isSimQa ? 'h-screen overflow-hidden' : 'min-h-screen'}`}>
      <Sidebar navItems={navItems} batchColor="superAdmin" logoText="EduAI" />
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar greeting="Welcome," userName={user?.full_name ?? 'Super Admin'} subtitle="Manage every school on the EduAI platform." batchColor="superAdmin" profileHref="/super-admin/profile" />
        <main
          className={
            isSimQa
              ? 'reader-embed relative flex-1 min-h-0 w-full overflow-hidden'
              : 'flex-1 p-8 overflow-y-auto max-w-7xl w-full mx-auto'
          }
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
};
