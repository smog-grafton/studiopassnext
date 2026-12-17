'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Download, Headphones, Radio, MicVocal, Megaphone, X } from 'lucide-react'
import { Brand, Wave } from '@/components/media/Graphics'
import { roles } from '@/data/content'

const roleIcons = { listeners: Headphones, stations: Radio, creators: MicVocal, brands: Megaphone }
const pages = [
  { href: '/how-it-works', label: 'How it works' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]
function AudienceLinks({ path }: { path: string }) {
  return (
    <div className="nav-roles">
      {roles.map((role) => {
        const Icon = roleIcons[role.id]
        return (
          <Link href={role.href} key={role.id} aria-current={role.href === path ? 'page' : undefined}>
            <Icon strokeWidth={1.8} />
            <span>
              <strong>{role.label}</strong>
              <small>{role.copy}</small>
            </span>
          </Link>
        )
      })}
    </div>
  )
}

export function Header() {
  const pathname = usePathname()
  return <Navigation key={pathname} path={pathname} />
}

function Navigation({ path }: { path: string }) {
  const [open, setOpen] = useState(false)
  const [compact, setCompact] = useState(false)
  const [mobile, setMobile] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const sentinel = useRef<HTMLSpanElement>(null)
  const light = ['/for-creators', '/partners', '/how-it-works', '/contact', '/download'].includes(path)
  useEffect(() => {
    const watch = new IntersectionObserver(([entry]) => setCompact(!entry.isIntersecting))
    watch.observe(sentinel.current!)
    return () => watch.disconnect()
  }, [])
  useEffect(() => {
    if (!mobile) return
    const panel = dialog.current!
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    panel.showModal()
    const desktop = matchMedia('(min-width: 1001px)')
    const close = () => {
      if (desktop.matches) setMobile(false)
    }
    desktop.addEventListener('change', close)
    return () => {
      panel.close()
      document.body.style.overflow = previous
      desktop.removeEventListener('change', close)
    }
  }, [mobile])
  const links = pages.map(({ href, label }) => (
    <Link href={href} key={href} aria-current={path === href ? 'page' : undefined}>
      {label}
    </Link>
  ))
  const partner = (
    <Link
      className="partner-link"
      href="/partners"
      aria-current={path === '/partners' ? 'page' : undefined}
    >
      Become a partner
    </Link>
  )
  const download = (
    <Link className="btn nav-download" href="/download">
      <Download size={17} />
      Get the app
    </Link>
  )
  return (
    <>
      <span ref={sentinel} className="mast-sentinel" aria-hidden="true" />
      <header
        className={
          'mast ' +
          (light ? 'paper ' : path === '/for-listeners' || path === '/for-brands' ? 'blue-cover ' : '') +
          (compact ? 'compact ' : '') +
          (open ? 'expanded' : '')
        }
        onKeyDown={(e) => {
          if (e.key === 'Escape' && open) {
            setOpen(false)
            trigger.current?.focus()
          }
        }}
        onClick={(e) => {
          if ((e.target as Element).closest('a')) {
            setOpen(false)
            setMobile(false)
          }
        }}
      >
        {open && <div className="nav-dismiss" onPointerDown={() => setOpen(false)} />}
        <div className="mast-inner wrap">
          <Brand />
          <nav className="main-nav" aria-label="Main">
            <div
              className="nav-flyout"
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
              }}
            >
              <button
                ref={trigger}
                aria-expanded={open}
                aria-controls={open ? 'people' : undefined}
                className={path.startsWith('/for-') ? 'audience-current' : ''}
                onClick={() => setOpen((v) => !v)}
              >
                Who it’s for <ChevronDown size={16} />
              </button>
              {open && (
                <div id="people" className="nav-panel">
                  <AudienceLinks path={path} />
                  <Link className="panel-try" href="/how-it-works">
                    <Wave /> Try the listener and studio demo
                  </Link>
                </div>
              )}
            </div>
            {links}
          </nav>
          <div className="mast-end">
            {partner}
            {download}
            <button
              type="button"
              className="explore-menu"
              onClick={() => setMobile(true)}
              aria-label="Open menu"
              aria-haspopup="dialog"
            >
              <span>Menu</span>
              <i aria-hidden="true" />
            </button>
          </div>
        </div>
        <dialog
          ref={dialog}
          className="navigation-sheet"
          aria-label="Explore StudioPass"
          onCancel={() => setMobile(false)}
        >
          <div className="sheet-top">
            <Brand />
            <button autoFocus aria-label="Close menu" onClick={() => setMobile(false)}>
              <X />
            </button>
          </div>
          <nav aria-label="Mobile">
            <p className="eyeline">Who it’s for</p>
            <AudienceLinks path={path} />
            <div className="more-links">
              {links}
              {partner}
            </div>
            <div className="sheet-end">
              {download}
              <Wave />
            </div>
          </nav>
        </dialog>
      </header>
    </>
  )
}
