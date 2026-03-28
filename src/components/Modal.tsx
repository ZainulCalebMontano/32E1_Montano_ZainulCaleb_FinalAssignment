import { useEffect } from 'react'
import '../styles/Modal.css'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  sender: string
  message: string
}

export default function Modal({ isOpen, onClose, sender, message }: ModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'auto'
    }

    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [isOpen])

  if (!isOpen) return null

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-content">
        <div className="modal-header">
          <h2 className="modal-title">Message Received!</h2>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            ×
          </button>
        </div>
        <div className="modal-body">
          <div className="submission-detail">
            <label className="detail-label">From:</label>
            <p className="detail-value">{sender}</p>
          </div>
          <div className="submission-detail">
            <label className="detail-label">Message:</label>
            <p className="detail-value message-text">{message}</p>
          </div>
        </div>
        <div className="modal-footer">
          <button
            type="button"
            className="btn btn-primary"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
