import { lazy, Suspense } from 'react';
import { Outlet } from 'react-router-dom';

import { CONFIG } from 'src/config-global';
import { DashboardLayout } from 'src/layouts/dashboard';

import { LoadingScreen } from 'src/components/loading-screen';

import { AuthGuard } from 'src/auth/guard';
// Customer
const CustomerViewPage = lazy(() => import('src/pages/dashboard/customer/view'));
const CustomerListPage = lazy(() => import('src/pages/dashboard/customer/list'));
const CustomerEditPage = lazy(() => import('src/pages/dashboard/customer/edit'));

// ----------------------------------------------------------------------

// Overview
const IndexPage = lazy(() => import('src/pages/dashboard'));

// ----------------------------------------------------------------------

const layoutContent = (
  <DashboardLayout>
    <Suspense fallback={<LoadingScreen />}>
      <Outlet />
    </Suspense>
  </DashboardLayout>
);

export const dashboardRoutes = [
  {
    path: 'dashboard',
    element: CONFIG.auth.skip ? <>{layoutContent}</> : <AuthGuard>{layoutContent}</AuthGuard>,
    children: [
      { element: <IndexPage />, index: true },
      { path: 'customer/list', element: <CustomerListPage /> },
      { path: 'customer/view/:loan_account', element: <CustomerViewPage /> },
      { path: 'customer/edit/:id', element: <CustomerEditPage /> },
    ],
  },
];

