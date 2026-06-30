import { createHashRouter, Navigate } from 'react-router';
import { DesktopLayout } from './components/DesktopLayout';
import DesktopGoldDashboard from './components/DesktopGoldDashboard';
import { DesktopBuyGold, DesktopSellGold, DesktopBuySuccess, DesktopSellSuccess } from './components/DesktopTrade';
import { DesktopMarket, DesktopPortfolio, DesktopTransactions } from './components/DesktopAnalytics';
import { DesktopProducts, DesktopJewellery, DesktopDelivery } from './components/DesktopCommerce';
import { DesktopAccount, DesktopProfile } from './components/DesktopAccount';

export const desktopRouter = createHashRouter([
  // Redirect root and any /screen/* mobile paths to the desktop gold dashboard
  { path: '/',          element: <Navigate to="/d/gold" replace /> },
  { path: '/screen/*',  element: <Navigate to="/d/gold" replace /> },

  {
    path: '/d',
    Component: DesktopLayout,
    children: [
      { index: true,          element: <Navigate to="/d/gold" replace /> },
      { path: 'main',         Component: DesktopGoldDashboard },
      { path: 'gold',         Component: DesktopGoldDashboard },
      { path: 'buy',          Component: DesktopBuyGold },
      { path: 'sell',         Component: DesktopSellGold },
      { path: 'buy-success',  Component: DesktopBuySuccess },
      { path: 'sell-success', Component: DesktopSellSuccess },
      { path: 'market',       Component: DesktopMarket },
      { path: 'portfolio',    Component: DesktopPortfolio },
      { path: 'transactions', Component: DesktopTransactions },
      { path: 'product',      Component: DesktopProducts },
      { path: 'jewellery',    Component: DesktopJewellery },
      { path: 'delivery',     Component: DesktopDelivery },
      { path: 'account',      Component: DesktopAccount },
      { path: 'profile',      Component: DesktopProfile },
    ],
  },

  // Catch-all: redirect anything else to gold dashboard
  { path: '*', element: <Navigate to="/d/gold" replace /> },
]);
