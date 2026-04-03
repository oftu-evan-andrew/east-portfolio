import { useRef, useState } from 'react'
import { NavBar } from './components/NavBar'
import { Terminal } from './components/Terminal/Terminal'
import type { PageKey } from './types'

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageKey>('home')
  const simulateRef = useRef<((cmd: string) => void) | null>(null)

  const handleNavClick = (cmd: string) => {
    simulateRef.current?.(cmd)
    const pageMap: Record<string, PageKey> = {
      home: 'home', about: 'about', projects: 'projects',
      skills: 'skills', contact: 'contact', help: 'help',
    }
    if (pageMap[cmd]) setCurrentPage(pageMap[cmd])
  }

  const handlePageChange = (page: string) => {
    const pageMap: Record<string, PageKey> = {
      home: 'home', about: 'about', projects: 'projects',
      skills: 'skills', contact: 'contact', help: 'help',
    }
    if (pageMap[page]) setCurrentPage(pageMap[page])
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-terminal-bg relative">

      {/* ── CRT scanlines — real DOM elements so pointer-events:none is reliable ── */}
      <div aria-hidden className="fixed inset-0 z-[9999] pointer-events-none"
        style={{ background: 'repeating-linear-gradient(to bottom, transparent 0px, transparent 2px, rgba(0,0,0,0.07) 2px, rgba(0,0,0,0.07) 4px)' }}
      />
      <div aria-hidden className="fixed inset-x-0 top-0 h-[60px] z-[9998] pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, transparent, rgba(0,255,65,0.025) 50%, transparent)',
          animation: 'scanline 8s linear infinite'
        }}
      />

      {/* <NavBar currentPage={currentPage} onNavClick={handleNavClick} /> */}

      <main className="flex-1 overflow-hidden flex flex-col">
        <div className="flex-1 overflow-hidden relative">
          {/* Vignette */}
          <div aria-hidden
            className="absolute inset-0 pointer-events-none z-10"
            style={{ background: 'radial-gradient(ellipse at center, transparent 60%, rgba(0,0,0,0.55) 100%)' }}
          />
          <div className="h-full overflow-hidden relative z-20">
            <Terminal simulateRef={simulateRef} onPageChange={handlePageChange} />
          </div>
        </div>
        <StatusBar currentPage={currentPage} />
      </main>
    </div>
  )
}

function StatusBar({ currentPage }: { currentPage: PageKey }) {
  const now = new Date()
  const time = now.toLocaleTimeString('en-PH', { hour: '2-digit', minute: '2-digit', hour12: false })
  return (
    <footer className="flex items-center justify-between px-4 py-1 bg-terminal-green text-terminal-bg font-mono text-[11px] select-none">
      <div className="flex items-center gap-3">
        <span className="font-bold tracking-widest">NORMAL</span>
        <span className="opacity-60">│</span>
        <span className="font-semibold">~/{currentPage}</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="opacity-70">bash</span>
        <span className="opacity-60">│</span>
        <span className="opacity-70">UTF-8</span>
        <span className="opacity-60">│</span>
        <span className="font-semibold">{time}</span>
      </div>
    </footer>
  )
}