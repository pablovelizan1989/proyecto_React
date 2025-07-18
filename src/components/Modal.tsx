import type { ReactNode } from 'react'
import ReactDOM from 'react-dom'
import styles from '../styles/Modal.module.css'

type ModalProps = {
  children: ReactNode
  onClose: () => void
}

const modalRoot = document.getElementById('modal-root') as HTMLElement

const Modal = ({ children, onClose }: ModalProps) => {
  return ReactDOM.createPortal(
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.content} onClick={(e) => e.stopPropagation()}>
        <button className={styles.close} onClick={onClose}>×</button>
        {children}
      </div>
    </div>,
    modalRoot
  )
}

export default Modal