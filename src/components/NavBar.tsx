import { useState } from 'react'
import type { PageKey } from '../types'

interface NavBarProps {
  currentPage: PageKey
  onNavClick:  (cmd: string) => void
}

const NAV_ITEMS: { label: string; cmd: string; page: PageKey }[] = [
  { label: '~/',       cmd: 'home',     page: 'home'     },
  { label: 'about',    cmd: 'about',    page: 'about'    },
  { label: 'projects', cmd: 'projects', page: 'projects' },
  { label: 'skills',   cmd: 'skills',   page: 'skills'   },
  { label: 'contact',  cmd: 'contact',  page: 'contact'  },
]

export function NavBar({ currentPage, onNavClick }: NavBarProps) {
  const [hovered, setHovered] = useState<string | null>(null)

  return (
    <header className="flex items-center justify-between px-5 py-3 border-b border-terminal-border bg-terminal-surface select-none">
      <div className="flex items-center gap-4">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-[#ff5f57] shadow-[0_0_4px_#ff5f5780]" />
          <div className="w-3 h-3 rounded-full bg-[#febc2e] shadow-[0_0_4px_#febc2e80]" />
          <div className="w-3 h-3 rounded-full bg-[#28c840] shadow-[0_0_4px_#28c84080]" />
        </div>
        <span className="font-mono text-xs text-terminal-muted hidden sm:block">
          alex@portfolio — bash — 120×40
        </span>
      </div>

      <nav className="flex items-center gap-1">
        {NAV_ITEMS.map(({ label, cmd, page }) => {
          const isActive = currentPage === page
          return (
            <button
              key={cmd}
              onClick={() => onNavClick(cmd)}
              onMouseEnter={() => setHovered(cmd)}
              onMouseLeave={() => setHovered(null)}
              className={[
                'relative font-mono text-xs px-3 py-1.5 rounded transition-all duration-150 border',
                isActive
                  ? 'text-terminal-green border-terminal-green bg-[#003d0f]'
                  : hovered === cmd
                    ? 'text-terminal-white border-terminal-border bg-terminal-border'
                    : 'text-terminal-muted border-transparent',
              ].join(' ')}
            >
              {isActive && (
                <span className="absolute left-1.5 top-1/2 -translate-y-1/2 text-terminal-green text-[8px]">▶</span>
              )}
              <span className={isActive ? 'ml-2' : ''}>{label}</span>
            </button>
          )
        })}

        <button
          onClick={() => onNavClick('help')}
          className="font-mono text-xs px-3 py-1.5 text-terminal-amber border border-terminal-amber/20 rounded hover:bg-terminal-amber/10 transition-all duration-150 ml-1"
        >
          ?
        </button>
      </nav>
    </header>
  )
}
