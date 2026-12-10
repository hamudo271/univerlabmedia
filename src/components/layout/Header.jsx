import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import { useContent } from '../../context/ContentContext.jsx';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState(null); // desktop dropdown (nav path)
  const [openSub, setOpenSub] = useState(null); // mobile accordion (nav path)
  const closeTimer = useRef(null);
  const location = useLocation();
  const { header } = useContent('global');
  const { services } = useContent('serviceDetail');
  const { brand, nav: navItems } = header;

  // Service detail pages hang off the "서비스 소개" entry as a dropdown.
  const submenus = {
    '/service': services.items.map((s) => ({
      name: s.title,
      subtitle: s.subtitle,
      path: `/service/${s.id}`,
    })),
  };

  // Small close delay so the pointer can travel from the trigger to the panel
  // across the gap without the menu snapping shut.
  const openDropdown = (path) => {
    clearTimeout(closeTimer.current);
    setOpenMenu(path);
  };
  const closeDropdown = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenMenu(null), 140);
  };
  useEffect(() => () => clearTimeout(closeTimer.current), []);

  // 문의 메뉴는 글자 링크 대신 오른쪽 끝의 파란 버튼으로 보여준다 (문구·주소는 CMS 그대로).
  const isCta = (item) => item.path === '/contact';
  const linkItems = navItems.filter((item) => !isCta(item));
  const ctaItem = navItems.find(isCta);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close the menu on route change.
  useEffect(() => {
    setIsOpen(false);
    setOpenMenu(null);
    setOpenSub(null);
  }, [location]);

  // Lock background scroll while the menu is open (pause Lenis too, so the
  // smooth-scroll loop doesn't keep moving the page behind the overlay).
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.lenis?.stop();
    } else {
      document.body.style.overflow = '';
      window.lenis?.start();
    }
    return () => {
      document.body.style.overflow = '';
      window.lenis?.start();
    };
  }, [isOpen]);

  return (
    <>
      <header
        className={`fixed left-0 top-0 z-50 w-full border-b border-[rgba(2,32,71,0.08)] bg-white/90 backdrop-blur-[20px] backdrop-saturate-[1.8] transition-shadow duration-300 ${
          scrolled && !isOpen ? 'shadow-[0_8px_28px_rgba(0,27,55,0.06)]' : ''
        }`}
      >
        <div className="wrap flex h-16 items-center justify-between gap-6 lg:h-[76px]">
          <Link to="/" className="z-[60] flex shrink-0 items-center" aria-label={brand}>
            <img src="/brand/logo.png" alt={brand} className="h-8 w-auto lg:h-9" />
          </Link>

          {/* Desktop / tablet horizontal nav. The hamburger + sheet menu only
              exist below md, so the two navigations never show together. */}
          <nav className="hidden flex-1 items-center justify-center gap-0.5 md:flex lg:gap-1.5">
            {linkItems.map((item) => {
              const sub = submenus[item.path];
              const expanded = openMenu === item.path;
              const active =
                location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path + '/'));
              return (
                <div
                  key={item.path}
                  className="relative"
                  onMouseEnter={sub ? () => openDropdown(item.path) : undefined}
                  onMouseLeave={sub ? closeDropdown : undefined}
                >
                  <Link
                    to={item.path}
                    onFocus={sub ? () => openDropdown(item.path) : undefined}
                    aria-haspopup={sub ? 'true' : undefined}
                    aria-expanded={sub ? expanded : undefined}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center gap-1 whitespace-nowrap rounded-xl px-2.5 py-2 text-[15px] font-semibold tracking-[-0.02em] transition-colors hover:bg-bg-soft lg:px-3.5 lg:text-[15.5px] ${
                      active ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    {item.name}
                    {sub && (
                      <ChevronDown
                        size={15}
                        className={`text-text-muted transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
                      />
                    )}
                  </Link>

                  {sub && (
                    /* Dropdown panel. pt-3 is a transparent hover bridge so the
                       pointer can cross the gap without closing the menu. */
                    <div
                      className={`absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-3 transition-all duration-200 ${
                        expanded
                          ? 'pointer-events-auto translate-y-0 opacity-100'
                          : 'pointer-events-none -translate-y-1 opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden rounded-[18px] border border-[rgba(2,32,71,0.06)] bg-bg-elevated p-2 shadow-[var(--shadow-pop)]">
                        {sub.map((s) => (
                          <Link
                            key={s.path}
                            to={s.path}
                            onClick={() => setOpenMenu(null)}
                            className="group/item block rounded-xl px-4 py-3 transition-colors hover:bg-bg-soft"
                          >
                            <span className="block text-[11px] font-semibold tracking-[0.02em] text-text-muted">
                              {s.subtitle}
                            </span>
                            <span className="mt-0.5 block text-[15px] font-bold text-text-primary transition-colors group-hover/item:text-accent-primary">
                              {s.name}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            {ctaItem && (
              <Link to={ctaItem.path} className="btn btn-primary btn-sm hidden md:inline-flex">
                {ctaItem.name}
                <ArrowUpRight size={16} />
              </Link>
            )}

            {/* Animated hamburger — mobile only, morphs to an X when open */}
            <button
              onClick={() => setIsOpen((v) => !v)}
              aria-label="메뉴 열기"
              aria-expanded={isOpen}
              className="relative z-[60] -mr-2 flex h-11 w-11 items-center justify-center rounded-xl md:hidden"
            >
              <span className="relative block h-4 w-6">
                <span
                  className={`absolute left-0 block h-[2px] rounded-full bg-text-primary transition-all duration-300 ${
                    isOpen ? 'top-1/2 w-6 -translate-y-1/2 rotate-45' : 'top-0 w-6'
                  }`}
                />
                <span
                  className={`absolute left-0 top-1/2 block h-[2px] -translate-y-1/2 rounded-full bg-text-primary transition-all duration-300 ${
                    isOpen ? 'w-0 opacity-0' : 'w-4 opacity-100'
                  }`}
                />
                <span
                  className={`absolute left-0 block h-[2px] rounded-full bg-text-primary transition-all duration-300 ${
                    isOpen ? 'bottom-1/2 w-6 translate-y-1/2 -rotate-45' : 'bottom-0 w-6'
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen white sheet (mobile only). Sibling of <header> so the
          header's backdrop-blur can't become its containing block. */}
      <div
        className={`fixed inset-0 z-40 h-[100dvh] overflow-y-auto bg-white transition-[opacity,transform] duration-300 ease-[var(--ease-out-expo)] md:hidden ${
          isOpen ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0'
        }`}
      >
        <nav className="wrap flex min-h-full flex-col pb-10 pt-24">
          {linkItems.map((item) => {
            const sub = submenus[item.path];
            const expanded = openSub === item.path;
            return (
              <div key={item.path} className="border-b border-border-primary">
                <div className="flex items-center justify-between">
                  <Link
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className="flex-1 py-4 text-[23px] font-bold tracking-[-0.03em] text-text-primary"
                  >
                    {item.name}
                  </Link>
                  {sub && (
                    <button
                      onClick={() => setOpenSub(expanded ? null : item.path)}
                      aria-label={`${item.name} 하위 메뉴`}
                      aria-expanded={expanded}
                      className="flex h-11 w-11 items-center justify-center rounded-xl text-text-muted transition-colors hover:bg-bg-soft"
                    >
                      <ChevronDown size={22} className={`transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`} />
                    </button>
                  )}
                </div>

                {sub && (
                  <div
                    className={`grid overflow-hidden transition-all duration-300 ${
                      expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="min-h-0">
                      <div className="flex flex-col gap-1 pb-4">
                        {sub.map((s) => (
                          <Link
                            key={s.path}
                            to={s.path}
                            onClick={() => setIsOpen(false)}
                            className="rounded-xl px-3 py-2.5 text-[16px] font-semibold text-text-secondary transition-colors hover:bg-bg-soft hover:text-text-primary"
                          >
                            {s.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
          {ctaItem && (
            <Link
              to={ctaItem.path}
              onClick={() => setIsOpen(false)}
              className="btn btn-primary mt-8 w-full rounded-full"
            >
              {ctaItem.name} <ArrowUpRight size={18} />
            </Link>
          )}
        </nav>
      </div>
    </>
  );
};

export default Header;
