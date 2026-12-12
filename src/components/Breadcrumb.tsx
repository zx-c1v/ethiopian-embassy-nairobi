import React from 'react';
import { ChevronRight } from 'lucide-react';
import { PageRoute } from '../types/embassy';

interface BreadcrumbProps {
  currentLabel: string;
  onNavigate: (route: PageRoute) => void;
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ currentLabel, onNavigate }) => {
  return (
    <nav aria-label="Breadcrumb" className="border-b border-[#DCD6CA] bg-[#F8F6F1]">
      <div className="mx-auto flex max-w-6xl items-center gap-2 px-6 py-3 text-xs text-[#57534E]">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-medium text-[#114B2F] underline-offset-4 hover:underline"
        >
          Home
        </button>
        <ChevronRight className="h-3.5 w-3.5 text-[#8A8378]" aria-hidden="true" />
        <span aria-current="page" className="font-medium text-[#1A1917]">
          {currentLabel}
        </span>
      </div>
    </nav>
  );
};
