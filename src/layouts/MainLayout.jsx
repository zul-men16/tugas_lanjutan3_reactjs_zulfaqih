import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function MainLayout({ books, setBooks, handleAddBook }) {
  return (
    <div className="layout-wrapper">
      <Navbar />
      <main className="main-content">
        <Outlet context={{ books, setBooks, handleAddBook }} />
      </main>
      <Footer />
    </div>
  );
}
