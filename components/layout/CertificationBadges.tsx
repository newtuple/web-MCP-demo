'use client'
/* eslint-disable @next/next/no-img-element */

import { useRef } from 'react'
import { X, ShieldCheck, ExternalLink } from 'lucide-react'

const CERT = {
  standard: 'ISO/IEC 27001:2022',
  number: '3050260811139IS',
  image: '/images/certifications/iso-27001-certificate.webp',
  verifyUrl: 'https://www.qrocert.org',
  iafUrl: 'https://www.iafcertsearch.org',
}

const BADGES = [
  { src: '/images/certifications/qro.png', alt: 'QRO – Quality Research Organization' },
  { src: '/images/certifications/egac.png', alt: 'EGAC accredited, CAB 011905' },
  { src: '/images/certifications/iaf.png', alt: 'IAF – Member of Multilateral Recognition Arrangement' },
]

export default function CertificationBadges() {
  const dialog = useRef<HTMLDialogElement>(null)

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-haspopup="dialog"
        aria-label={`View ${CERT.standard} certificate`}
        className="group flex items-center gap-3 rounded-lg bg-white px-3 py-2 shadow-sm transition-shadow duration-200 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950"
      >
        {BADGES.map((b) => (
          <img key={b.src} src={b.src} alt={b.alt} draggable={false} className="h-10 w-auto select-none" />
        ))}
        <span className="hidden sm:block border-l border-gray-200 pl-3 text-left">
          <span className="block text-xs font-semibold text-gray-900">{CERT.standard}</span>
          <span className="block text-[11px] text-gray-500 group-hover:text-gray-700">View certificate</span>
        </span>
      </button>

      <dialog
        ref={dialog}
        aria-label={`${CERT.standard} certificate`}
        className="m-auto max-h-[90dvh] w-11/12 max-w-2xl flex-col overflow-hidden rounded-xl bg-gray-900 p-0 shadow-2xl backdrop:bg-black/80 open:flex print:hidden"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
      >
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-gray-800 px-4 py-3">
          <div className="flex items-center gap-2 text-sm text-white">
            <ShieldCheck className="h-4 w-4 text-green-400" />
            <span className="font-medium">{CERT.standard}</span>
            <span className="hidden text-gray-400 sm:inline">· Cert. {CERT.number}</span>
          </div>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label="Close"
            className="rounded-full p-1 text-gray-300 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-500/70"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div
          className="relative min-h-0 overflow-auto overscroll-contain bg-white"
          onContextMenu={(e) => e.preventDefault()}
        >
          <img
            src={CERT.image}
            alt={`${CERT.standard} certificate of registration for Newtuple Technologies Private Limited`}
            draggable={false}
            className="pointer-events-none block w-full select-none"
          />
          {/* transparent shield so the image can't be dragged or long-press saved */}
          <div className="absolute inset-0" />
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1 border-t border-gray-800 px-4 py-3 text-xs text-gray-400">
          <span>View-only copy. Verify validity with the issuer:</span>
          <a
            href={CERT.verifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-cobalt-400 hover:text-white"
          >
            qrocert.org <ExternalLink className="h-3 w-3" />
          </a>
          <a
            href={CERT.iafUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-cobalt-400 hover:text-white"
          >
            IAF CertSearch <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </dialog>
    </>
  )
}
