import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import { Outlet } from 'react-router-dom';
import ScrollToTopButton from '../ScrollToTopButton/ScrollToTopButton';

export default function Layout() {
  return (
    <>
      <Navbar  />
       <div >
      <Outlet />
      </div>
         <ScrollToTopButton />
      <Footer />
    </>
  );
}
