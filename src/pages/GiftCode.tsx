import { useState } from 'react'

const GiftCode = () => {
  const [giftCode, setGiftCode] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!giftCode.trim()) {
      setIsModalOpen(true)
      return
    }

    if (giftCode.length < 6) {
      setIsModalOpen(true)
      return
    }

    // Nhận thưởng thành công
    setSuccess('Nhận thưởng thành công!')
    setGiftCode('')

    setTimeout(() => {
      setSuccess('')
    }, 3000)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
  }

  return (
    <div className='space-y-6'>
      {/* NHẬN GIFTCODE Section */}
      <div className='border border-[rgba(255,255,255,0.05)] rounded-md bg-[#28282d]'>
        {/* Title */}
        <div className='flex items-center justify-center gap-3 border-b border-[rgba(255,255,255,0.05)] py-5'>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            className='w-[18px] text-[#fe5808]'
            fill='none'
            viewBox='0 0 24 24'
            stroke='currentColor'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7'
            />
          </svg>
          <h3 className='text-white text-lg font-bold uppercase'>NHẬN GIFTCODE</h3>
        </div>

        {/* Form */}
        <div className='p-6'>
          <form onSubmit={handleSubmit} className='space-y-4 max-w-md mx-auto'>
            {/* Giftcode Input */}
            <div>
              <input
                type='text'
                placeholder='Nhập Giftcode'
                value={giftCode}
                onChange={(e) => setGiftCode(e.target.value.toUpperCase())}
                className='w-full px-4 py-3 rounded-lg bg-[#3a3a40] text-white placeholder-gray-500 border border-[rgba(255,255,255,0.1)] focus:outline-none focus:ring-2 focus:ring-[#fe5b09] transition-all'
              />
            </div>

            {/* Error Message */}
            {error && <div className='text-red-500 text-sm text-center'>{error}</div>}

            {/* Success Message */}
            {success && <div className='text-green-500 text-sm text-center'>{success}</div>}

            {/* Submit Button */}
            <button
              type='submit'
              className='w-full py-3 rounded-lg bg-gradient-to-r from-[#fe5b09] to-[#fef9a6] text-white font-bold text-sm uppercase hover:opacity-90 transition-opacity'
            >
              NHẬN THƯỞNG
            </button>

            {/* Disclaimer */}
            <div className='space-y-2 pt-4 border-t border-[rgba(255,255,255,0.05)]'>
              <div className='text-white text-xs text-center'>
                LƯU Ý: HỆ THỐNG TỰ ĐỘNG KHÓA CHẶN CÁC TÀI KHOẢN LẠM DỤNG HOẶC SỬ DỤNG CLONE ĐỂ NHẬP CODE.
              </div>
              <div className='text-white text-xs text-center'>
                <span className='text-[#fef142]'>GIFTCODE</span> ĐƯỢC PHÁT NGẪU NHIÊN TẠI TELEGRAM.
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div
          onClick={handleCloseModal}
          className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4 animate-fadeIn'
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className='bg-[#28282d] rounded-lg border border-[rgba(255,255,255,0.05)] w-full max-w-md animate-scaleIn'
          >
            {/* Gradient line */}
            <div className='h-1 w-full bg-gradient-to-r from-[#fe5b09] via-[#ff8c00] to-[#fef9a6] rounded-t-lg'></div>

            {/* Header */}
            <div className='flex items-center gap-3 px-6 py-4 border-b border-[rgba(255,255,255,0.05)]'>
              <div className='w-8 h-8 bg-[#fe5808] rounded flex items-center justify-center'>
                <span className='text-white font-bold text-sm'>TX</span>
              </div>
              <h3 className='text-white text-lg font-semibold'>GAME.BANKAO.XYZ Thông Báo</h3>
            </div>

            {/* Content */}
            <div className='p-6'>
              <div className='space-y-4'>
                <div className='text-white text-center'>Vui lòng nhập giftcode!</div>

                <button
                  type='button'
                  onClick={handleCloseModal}
                  className='w-full py-3 rounded-lg bg-[#3a3a40] text-white font-semibold hover:bg-[#4a4a50] transition-colors'
                >
                  ĐÓNG
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default GiftCode
