import { Link, useLocation } from 'react-router-dom';
import NovaAvatar from './NovaAvatar';
import './Header.css';

export default function Header() {
  const { pathname } = useLocation();
  return (
    <header className="header">
      <Link to="/" className="header__brand">
        <NovaAvatar size={42} />
        <div>
          <div className="header__titulo">NOVA</div>
          <div className="header__sub">IA en construcción</div>
        </div>
      </Link>
      <nav className="header__nav">
        <Link to="/" className={pathname === '/' ? 'activo' : ''}>
          <span className="header__icono">🏠</span>
          <span className="header__txt">Inicio</span>
        </Link>
        <Link to="/votar" className={pathname === '/votar' ? 'activo' : ''}>
          <span className="header__icono">🗳️</span>
          <span className="header__txt">Votar</span>
        </Link>
        <Link to="/chat" className={pathname === '/chat' ? 'activo' : ''}>
          <span className="header__icono">💬</span>
          <span className="header__txt">Chat</span>
        </Link>
        <Link to="/admin" className={pathname === '/admin' ? 'activo' : ''}>
          <span className="header__icono">⚙️</span>
          <span className="header__txt">Admin</span>
        </Link>
      </nav>
    </header>
  );
}
