import { createHashRouter } from 'react-router';
import ScreenGallery from './components/ScreenGallery';
import UserFlow from './components/UserFlow';
import MainDashboard from './components/MainDashboard';
import GoldDashboard from './components/GoldDashboard';
import BuyGold from './components/BuyGold';
import SellGold from './components/SellGold';
import BuySuccess from './components/BuySuccess';
import SellSuccess from './components/SellSuccess';
import ProductsScreen from './components/ProductsScreen';
import MarketScreen from './components/MarketScreen';
import {
  DeliveryScreen,
  PortfolioDetailsScreen,
  TransactionsScreen,
  AccountInfoScreen,
  ProfileScreen,
  JewelleryScreen,
} from './components/PlaceholderScreen';


export const router = createHashRouter([
  { path: '/',                    Component: ScreenGallery },
  { path: '/flow',                Component: UserFlow },
  { path: '/screen/main',         Component: MainDashboard },
  { path: '/screen/gold',         Component: GoldDashboard },
  { path: '/screen/buy',          Component: BuyGold },
  { path: '/screen/sell',         Component: SellGold },
  { path: '/screen/buy-success',  Component: BuySuccess },
  { path: '/screen/sell-success', Component: SellSuccess },
  { path: '/screen/delivery',     Component: DeliveryScreen },
  { path: '/screen/portfolio',    Component: PortfolioDetailsScreen },
  { path: '/screen/market',       Component: MarketScreen },
  { path: '/screen/product',      Component: ProductsScreen },
  { path: '/screen/transactions', Component: TransactionsScreen },
  { path: '/screen/account',      Component: AccountInfoScreen },
  { path: '/screen/profile',      Component: ProfileScreen },
  { path: '/screen/jewellery',    Component: JewelleryScreen },
]);
