import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Inicio from './pages/Inicio';
import Votar from './pages/Votar';
import Chat from './pages/Chat';
import Admin from './pages/Admin';
import './App.css';

export default function App() {
  return (
    <div className="app">
      <div className="app__fondo" aria-hidden="true">
        <div className="app__blob app__blob--1" />
        <div className="app__blob app__blob--2" />
        <div className="app__blob app__blob--3" />
      </div>
      <Header />
      <main className="app__main">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/votar" element={<Votar />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
      <footer className="app__footer">
        <span>⚡ Construyendo NOVA en vivo · Hecho para estudiantes</span>
      </footer>
    </div>
  );
}
