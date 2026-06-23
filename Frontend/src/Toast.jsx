import React, { useEffect, useState } from 'react'

function Toast({ msg, type = 'info' }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setVisible(true), 10)
    const t2 = setTimeout(() => setVisible(false), 2200)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  const icons = {
    like:    '♥',
    unlike:  '♡',
    info:    '♪',
    success: '✓',
    error:   '✕',
  }

  return (
    <div className={`toast toast--${type}${visible ? ' toast--show' : ''}`}>
      <span className="toast-icon">{icons[type] || icons.info}</span>
      <span className="toast-msg">{msg}</span>
    </div>
  )
}

export default Toast
