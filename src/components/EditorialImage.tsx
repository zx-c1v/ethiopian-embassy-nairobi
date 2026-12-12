import React, { useState } from 'react';
import { Landmark } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  className?: string;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[16/9]',
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`m-0 ${className}`}>
      <div className={`relative w-full overflow-hidden bg-[#EFECE4] border border-[#DCD6CA] ${aspectClass}`}>
        {!failed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center text-[#57534E]">
            <Landmark className="h-7 w-7 text-[#114B2F]" aria-hidden="true" />
            <p className="max-w-sm text-sm font-medium text-[#1A1917]">{alt}</p>
          </div>
        )}
      </div>
      {caption ? (
        <figcaption className="mt-2.5 text-xs font-serif italic text-[#57534E]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
};
