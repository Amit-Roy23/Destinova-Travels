import React from 'react';
import { Compass } from 'lucide-react';

interface LoaderProps {
  text?: string;
  fullScreen?: boolean;
}

export const Loader: React.FC<LoaderProps> = ({
  text = 'Curating your travel experience...',
  fullScreen = false,
}) => {
  const content = (
    <div className="flex flex-col items-center justify-center p-8 space-y-4">
      <div className="relative">
        <Compass className="w-12 h-12 text-teal-400 animate-spin" style={{ animationDuration: '3s' }} />
        <div className="absolute inset-0 rounded-full blur-lg bg-teal-500/20 animate-pulse"></div>
      </div>
      <p className="text-sm font-medium text-slate-300 animate-pulse">{text}</p>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md">
        {content}
      </div>
    );
  }

  return content;
};
