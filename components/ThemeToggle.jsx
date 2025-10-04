'use client';

import { cn } from '@/utils/cn';
import { useTheme } from 'next-themes';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    document.body.style.setProperty('transition', 'background-color 0.3s ease-in-out, color 0.3s ease-in-out, border-color 0.3s ease-in-out, box-shadow 0.3s ease-in-out, text-shadow 0.3s ease-in-out, opacity 0.3s ease-in-out, filter 0.3s ease-in-out', 'important');

    setMounted(true);
  }, []);

  const isDark = theme === 'dark';

  if (!mounted) return null;

  return (
    <div
      onClick={() => setTheme(!isDark ? 'dark' : 'light')}
      className={cn('relative w-12 h-12 rounded-full cursor-pointer !transition-all !duration-700 ease-in-out',
        !isDark ? 'bg-yellow-400' : 'bg-gray-300')}
    >
      <div className={cn('absolute inset-0 flex items-center justify-center !transition-all !duration-700',
        !isDark ? 'rotate-0 opacity-100' : 'rotate-180 opacity-0')}>
        <Sun size={18} className="text-yellow-800" />
      </div>

      <div className={cn('absolute inset-0 flex items-center justify-center !transition-all !duration-700',
        !isDark ? 'rotate-180 opacity-0' : 'rotate-0 opacity-100')}>
        <Moon size={18} className="text-gray-700" />
      </div>
    </div>
  );
};

export default ThemeToggle;