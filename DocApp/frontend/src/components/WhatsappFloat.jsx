import React from 'react'

const WhatsappFloat = () => {
  return (
    <div>
        <a
        href="https://wa.me/6306335836"
        target="_blank"
        rel="noopener noreferrer"
        style={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            zIndex: 1000
        }}>
        <img className='h-14 w-14' src="https://img.icons8.com/color/48/000000/whatsapp--v1.png" alt="WhatsApp" />
        </a>

    </div>
  )
}

export default WhatsappFloat