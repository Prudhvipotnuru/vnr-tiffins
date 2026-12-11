import {
  createBrowserRouter,
  RouterProvider,
} from 'react-router-dom'
import Layout from './components/Layout';
import Menu from './pages/Menu';
import BulkOrders from './pages/BulkOrders';
import Contact from './pages/Contact';
import About from './pages/About';
import Home from './pages/Home';
import { LanguageProvider } from './context/LanguageContext';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'menu', element: <Menu /> },
      { path: 'bulk-orders', element: <BulkOrders /> },
      { path: 'about', element: <About /> },
      { path: 'contact', element: <Contact /> },
    ],
  }
])

function App() {
  return (
    <LanguageProvider>
      <RouterProvider router={router} />
    </LanguageProvider>
  )
}

export default App;