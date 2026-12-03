import React, { useState } from 'react';
import { BRAND } from '../data/siteData';

const LOGO_URL = 'https://atisa1staticcontent.blob.core.windows.net/images/Coretezwithgraphicnobackground.png';

export default function Logo({ className = 'h-9', showTagline = false }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="inline-flex flex-col">
      {!imgError ? (
        <img
          src={LOGO_URL}
          alt="Coretez"
          className={`${className} w-auto object-contain select-none`}
          onError={() => setImgError(true)}
        />
      ) : (
        <span className="font-display font-extrabold text-2xl tracking-tight select-none">
          <span className="text-[#0B0F19]">CORE</span>
          <span className="text-[#2563EB]">T</span>
          <span className="text-[#00D8F6]">EZ</span>
        </span>
      )}
      {showTagline && (
        <span className="mt-1.5 text-xs text-[#64748B] font-medium">
          {BRAND.slogan}
        </span>
      )}
    </div>
  );
}
