import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './Component/Layout/Layout';
import Home from './Component/Home/Home';
import About from './Component/About/About';
import Services from './Component/Services/Services';
import './App.css';
import Menu from './Component/Menu/Menu';
import OfferSection from './Component/OfferSection/OfferSection';
import Testimonial from './Component/Testimonial/Testimonial';
import Contact from './Component/Contact/Contact';
function App() {
  const routers = createBrowserRouter(
    [
      {
        path: '/',
        element: <Layout />,
        children: [
          { index: true, element: <Home /> }, // هيظهر على /
          { path: '/about', element: <About /> }, // هيظهر على /about
          { path: '/services', element: <Services /> }, // هيظهر على /services
          { path: '/menu', element: <Menu /> }, // هيظهر على /menu
          { path: '/offerSection', element: <OfferSection /> }, // هيظهر على /offerSection
          { path: '/testimonial', element: <Testimonial /> }, // هيظهر على /testimonial
         { path: '/contact', element: <Contact /> }, // هيظهر على /contact

        ],
      },
    ],
    { future: { v7_startTransition: true } }
  );

  return <RouterProvider router={routers} />;
}

export default App;
