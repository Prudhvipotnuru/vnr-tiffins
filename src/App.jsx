import {
  createBrowserRouter,
  RouterProvider,
} from 'react-router-dom'
import Layout from './components/Layout';
import Menu from './components/Menu';
import BulkOrders from './components/BulkOrders';
import Contact from './components/Contact';
import About from './components/About';
import Home from './components/Home';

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
  return <RouterProvider router={router} />
}

export default App;