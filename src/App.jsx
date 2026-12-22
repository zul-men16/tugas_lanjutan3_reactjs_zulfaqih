import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import AdminLayout from './layouts/AdminLayout';
import Home from './pages/Home';
import Books from './pages/Books';
import Team from './pages/Team';
import Contact from './pages/Contact';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import NotFound from './pages/NotFound';
import AdminOverview from './pages/admin/AdminOverview';
import AdminGenres from './pages/admin/AdminGenres';
import AdminAuthors from './pages/admin/AdminAuthors';
import initialBooks from './Utils/books';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';

export default function App() {
  const [books, setBooks] = useState(initialBooks);

  const handleAddBook = (newBook) => {
    setBooks((prev) => [newBook, ...prev]);
  };

  return (
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            <Route
              path="/"
              element={
                <MainLayout
                  books={books}
                  setBooks={setBooks}
                  handleAddBook={handleAddBook}
                />
              }
            >
              <Route index element={<Home />} />
              <Route path="books" element={<Books />} />
              <Route path="team" element={<Team />} />
              <Route path="contact" element={<Contact />} />
              <Route path="register" element={<RegisterPage />} />
              <Route path="login" element={<LoginPage />} />
              <Route path="*" element={<NotFound />} />
            </Route>

            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminOverview />} />
              <Route path="genres" element={<AdminGenres />} />
              <Route path="authors" element={<AdminAuthors />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  );
}
