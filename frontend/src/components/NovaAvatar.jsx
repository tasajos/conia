import './NovaAvatar.css';

export default function NovaAvatar({ size = 80, hablando = false }) {
  return (
    <div
      className={`nova-avatar ${hablando ? 'hablando' : ''}`}
      style={{ width: size, height: size }}
      aria-label="Avatar de NOVA"
    >
      <div className="nova-avatar__nucleo">
        <div className="nova-avatar__ojo nova-avatar__ojo--izq" />
        <div className="nova-avatar__ojo nova-avatar__ojo--der" />
      </div>
      <div className="nova-avatar__anillo nova-avatar__anillo--1" />
      <div className="nova-avatar__anillo nova-avatar__anillo--2" />
      <div className="nova-avatar__particulas">
        <span /><span /><span /><span />
      </div>
    </div>
  );
}
