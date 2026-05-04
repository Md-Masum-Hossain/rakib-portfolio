import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FaBars, FaXmark } from 'react-icons/fa6';
import Container from '@/components/common/Container';
import Button from '@/components/common/Button';
import { navLinks } from '@/constants/navLinks';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/5 bg-slate-950/75 backdrop-blur-xl">
      <Container className="flex items-center justify-between py-4">
        <NavLink to="/" className="group inline-flex items-center gap-3" aria-label="Go to home page">
          <span className="grid h-11 w-11 place-items-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10 text-lg font-bold text-cyan-300 shadow-glow">
            MR
          </span>
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-cyan-300/75">Portfolio</p>
            <p className="text-sm font-semibold text-white">Md Rakibul Islam</p>
          </div>
        </NavLink>

        <nav className="hidden items-center gap-1 rounded-full border border-white/8 bg-white/5 px-2 py-2 lg:flex">
          {navLinks.map((link) => {
            return (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm font-medium transition ${
                    isActive ? 'bg-cyan-300 text-slate-950' : 'text-slate-300 hover:bg-white/6 hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Button to="/contact" variant="primary">
            Hire Me
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((current) => !current)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white lg:hidden"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <FaXmark /> : <FaBars />}
        </button>
      </Container>

      {menuOpen ? (
        <div className="border-t border-white/8 bg-slate-950/95 lg:hidden">
          <Container className="flex flex-col gap-3 py-4">
            {navLinks.map((link) => {
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-2xl px-4 py-3 text-sm font-medium transition ${
                      isActive ? 'bg-cyan-300 text-slate-950' : 'bg-white/5 text-slate-200 hover:bg-white/10'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              );
            })}
            <Button to="/contact" variant="primary" className="mt-1 w-full justify-center" onClick={() => setMenuOpen(false)}>
              Hire Me
            </Button>
          </Container>
        </div>
      ) : null}
    </header>
  );
}

export default Navbar;