import { Outlet, NavLink } from 'react-router-dom';
import Breadcrumbs from './Breadcrumbs';
import { useAuth } from '../context/AuthContext';

const Layout = () => {
  const { user, logout } = useAuth();

  return (
    <div className="app-layout">
      <header>
        <nav>
          <h1>RBAC Store</h1>
          <div className="nav-links">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="about">About</NavLink>
            <NavLink to="products">Products</NavLink>
            <NavLink to="contact">Contact</NavLink>
            {user ? (
               <button onClick={logout} className="auth-btn">Logout ({user.username})</button>
            ) : (
               <NavLink to="login">Login</NavLink>
            )}
          </div>
        </nav>
        <Breadcrumbs />
      </header>
      
      <main>
        <Outlet />
      </main>

      <footer>
        <p>&copy; 2026 My Application</p>
      </footer>
    </div>
  );
};

export default Layout;
