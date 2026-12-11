import React, { useEffect } from 'react'

export function Modal({ isOpen, onClose, children, title, maxWidth = '480px' }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      return () => { document.body.style.overflow = '' }
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div
      onClick={onClose}
      className="modal-overlay"
      style={{
        position: 'fixed', inset: 0, zIndex: 1000,
        background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '20px',
        animation: 'fadeIn 0.2s ease',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        className="modal-panel"
        style={{
          width: '100%', maxWidth,
          // Never taller than the visible screen: scroll inside instead of
          // pushing the title and buttons off the top and bottom.
          maxHeight: '100%', overflowY: 'auto', overscrollBehavior: 'contain',
          background: 'var(--bg-card)',
          border: '1px solid var(--border-default)',
          borderRadius: 'var(--radius-xl)',
          padding: '32px',
          boxShadow: 'var(--shadow-lg)',
        }}
      >
        {title && (
          <h2 className="modal-title" style={{
            fontFamily: 'var(--font-display)', fontSize: '20px',
            marginBottom: '24px', color: 'var(--text-primary)',
          }}>
            {title}
          </h2>
        )}
        {children}
      </div>
    </div>
  )
}
