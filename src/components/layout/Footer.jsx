import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useContent } from '../../context/ContentContext.jsx';

const Footer = () => {
  const { footer } = useContent('global');
  const {
    brand,
    tagline,
    ctaButton,
    addressLabel,
    address,
    contactLabel,
    phone,
    email,
    infoLabel,
    businessName,
    businessNumber,
    channelsLabel,
    // Older CMS rows predate this field, so fall back to an empty list.
    channels = [],
    copyright,
    termsLink,
    termsPath,
    privacyLink,
    privacyPath,
  } = footer;

  return (
    <footer className="bg-ink-footer pb-12 pt-[clamp(64px,7vw,96px)] text-[#9aa1ad]">
      <div className="wrap">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          <div>
            <img src="/brand/logo.png" alt={brand} className="mb-6 h-9 w-auto brightness-0 invert" />
            <p className="max-w-md whitespace-pre-line text-[15px] leading-relaxed text-[#b3b9c3]">{tagline}</p>
          </div>
          <Link to="/contact" className="btn btn-primary btn-sm h-[46px] rounded-full px-6">
            {ctaButton} <ArrowRight size={16} />
          </Link>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-white/10 pt-10 text-[13.5px] leading-relaxed sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <strong className="mb-3 block text-[12px] font-bold uppercase tracking-[0.08em] text-white">{addressLabel}</strong>
            <p>{address}</p>
          </div>
          <div>
            <strong className="mb-3 block text-[12px] font-bold uppercase tracking-[0.08em] text-white">{contactLabel}</strong>
            <p>{phone}</p>
            <p>{email}</p>
          </div>
          <div>
            <strong className="mb-3 block text-[12px] font-bold uppercase tracking-[0.08em] text-white">{infoLabel}</strong>
            <p>{businessName}</p>
            <p>{businessNumber}</p>
          </div>
          {channels.length > 0 && (
            <div>
              <strong className="mb-3 block text-[12px] font-bold uppercase tracking-[0.08em] text-white">{channelsLabel}</strong>
              {channels.map((c) => (
                <p key={c.url}>
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline-offset-4 transition-colors hover:text-white hover:underline"
                  >
                    {c.name}
                  </a>
                </p>
              ))}
            </div>
          )}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 text-[12.5px] text-[#8b919c] md:flex-row md:items-center">
          <p>{copyright}</p>
          <div className="flex gap-6">
            <Link to={termsPath} className="transition-colors hover:text-white">{termsLink}</Link>
            <Link to={privacyPath} className="font-semibold text-[#c4c9d1] transition-colors hover:text-white">{privacyLink}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
