import { useState } from 'react'
import { useForm } from 'react-hook-form'
import Modal from './Modal'
import '../styles/ContactForm.css'

interface ContactFormData {
  sender: string
  message: string
}

export default function ContactForm() {
  const [showModal, setShowModal] = useState(false)
  const [submittedData, setSubmittedData] = useState<ContactFormData | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    defaultValues: {
      sender: '',
      message: '',
    },
  })

  const onSubmit = (data: ContactFormData) => {
    setSubmittedData(data)
    setShowModal(true)
    reset()
  }

  const handleCloseModal = () => {
    setShowModal(false)
  }

  return (
    <>
      <section className="contact-form-section">
        <h2 className="contact-form-heading">Send a Message</h2>
        <form className="contact-form" onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label htmlFor="sender" className="form-label">Sender Name</label>
            <input
              id="sender"
              type="text"
              className={`form-input ${errors.sender ? 'input-error' : ''}`}
              placeholder="Your name"
              {...register('sender', {
                required: 'Name is required',
                minLength: {
                  value: 2,
                  message: 'Name must be at least 2 characters',
                },
                maxLength: {
                  value: 50,
                  message: 'Name cannot exceed 50 characters',
                },
              })}
              aria-invalid={errors.sender ? 'true' : 'false'}
            />
            {errors.sender && (
              <span className="error-message">{errors.sender.message}</span>
            )}
          </div>
          <div className="form-group">
            <label htmlFor="message" className="form-label">Message</label>
            <textarea
              id="message"
              className={`form-textarea ${errors.message ? 'input-error' : ''}`}
              placeholder="Your message..."
              rows={5}
              {...register('message', {
                required: 'Message is required',
                minLength: {
                  value: 10,
                  message: 'Message must be at least 10 characters',
                },
                maxLength: {
                  value: 500,
                  message: 'Message cannot exceed 500 characters',
                },
              })}
              aria-invalid={errors.message ? 'true' : 'false'}
            />
            {errors.message && (
              <span className="error-message">{errors.message.message}</span>
            )}
          </div>
          <button type="submit" className="btn btn-primary">Send Message</button>
        </form>
      </section>

      {submittedData && (
        <Modal
          isOpen={showModal}
          onClose={handleCloseModal}
          sender={submittedData.sender}
          message={submittedData.message}
        />
      )}
    </>
  )
}
