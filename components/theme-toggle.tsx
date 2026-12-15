'use client';

import { Monitor, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

import { Button } from '@/components/ui/button';
import { useIsClient } from '@/hooks/use-is-client';

const ORDER = ['dark', 'light', 'system'] as const;
const LABELS = { dark: 'Dark', light: 'Light', system: 'System' } as const;

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const isClient = useIsClient();

  const current = (ORDER as readonly string[]).includes(theme ?? '')
    ? (theme as (typeof ORDER)[number])
    : 'system';
  const next = ORDER[(ORDER.indexOf(current) + 1) % ORDER.length];
  const Icon = current === 'dark' ? Moon : current === 'light' ? Sun : Monitor;

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(next)}
      aria-label={isClient ? `Theme: ${LABELS[current]}. Switch to ${LABELS[next]}` : 'Change theme'}
      title={isClient ? `Theme: ${LABELS[current]}` : undefined}
    >
      {isClient ? <Icon aria-hidden /> : <Moon aria-hidden className="opacity-0" />}
    </Button>
  );
}
