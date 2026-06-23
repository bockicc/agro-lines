import { createBrowserRouter } from 'react-router-dom';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductCategory from './pages/ProductCategory';
import AgriculturalChains from './pages/AgriculturalChains';
import Partners from './pages/Partners';
import About from './pages/About';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

export const router = createBrowserRouter([
  { path: '/', element: <Home />, errorElement: <NotFound /> },
  { path: '/products', element: <Products /> },
  { path: '/products/standard-chains', element: <ProductCategory datasetKey="standard-chains" /> },
  { path: '/products/renold', element: <ProductCategory datasetKey="renold" /> },
  { path: '/products/agricultural-chains', element: <AgriculturalChains /> },
  { path: '/partners', element: <Partners /> },
  { path: '/about', element: <About /> },
  { path: '/contact', element: <Contact /> },
  { path: '*', element: <NotFound /> },
]);
