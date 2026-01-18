import { useState } from 'react'

const RutTien = () => {
  const [balance] = useState(3059421) // Số dư mẫu
  const [totalDeposit] = useState(0)
  const [totalWithdrawn] = useState(0)
  const [withdrawAmount, setWithdrawAmount] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)

  const formatCurrency = (amount: number) => {
    return amount.toLocaleString('vi-VN')
  }

  const handleRefresh = () => {
    // Refresh balance logic
    console.log('Refreshing balance...')
  }

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    const amount = parseFloat(withdrawAmount.replace(/,/g, ''))

    if (!withdrawAmount.trim()) {
      setError('Vui lòng nhập số tiền muốn rút')
      return
    }

    if (isNaN(amount) || amount <= 0) {
      setError('Số tiền không hợp lệ')
      return
    }

    if (amount > balance) {
      setError('Số dư không đủ để rút')
      return
    }

    if (amount < 100000) {
      setIsModalOpen(true)
      return
    }

    // Rút tiền thành công
    setSuccess('Yêu cầu rút tiền đã được gửi thành công!')
    setWithdrawAmount('')

    setTimeout(() => {
      setSuccess('')
    }, 3000)
  }

  return (
    <div className='space-y-6'>
      {/* SỐ DƯ CÁ NHÂN Section */}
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
              d='M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6'
            />
          </svg>
          <h3 className='dashbox__title text-lg'>SỐ DƯ CÁ NHÂN</h3>
        </div>

        {/* Balance Info */}
        <div className='p-6 text-center'>
          <div className='flex items-center justify-center gap-3 mb-4'>
            <span className='text-white text-sm'>SỐ DƯ:</span>
            <span className='text-[#fef142] font-bold text-sm'>{formatCurrency(balance)} VND</span>
            <button
              onClick={handleRefresh}
              className='text-[#fe5808] hover:opacity-80 transition-opacity p-1 rounded-full hover:bg-[rgba(254,88,8,0.1)]'
            >
              <svg
                className='w-5 h-5'
                xmlns='http://www.w3.org/2000/svg'
                fill='none'
                viewBox='0 0 24 24'
                stroke='currentColor'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15'
                />
              </svg>
            </button>
          </div>
          <div className='text-white text-sm'>
            TỔNG NẠP: <span className='text-[#fef142]'>{formatCurrency(totalDeposit)}</span> ĐÃ RÚT:{' '}
            <span className='text-[#fef142]'>{formatCurrency(totalWithdrawn)}</span>
          </div>
        </div>

        <div className='p-6 border-t border-[rgba(255,255,255,0.05)]'>
          <form onSubmit={handleWithdraw} className='space-y-4 max-w-[380px] mx-auto'>
            <div>
              <input
                type='text'
                placeholder='Nhập số tiền muốn rút'
                value={withdrawAmount}
                onChange={(e) => {
                  const value = e.target.value.replace(/[^\d]/g, '')
                  setWithdrawAmount(value)
                }}
                className='w-full px-4 py-3 rounded-lg bg-[#3a3a40] text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#fe5b09] transition-all text-center text-lg'
              />
            </div>

            {error && <div className='text-red-500 text-sm text-center'>{error}</div>}
            {success && <div className='text-green-500 text-sm text-center'>{success}</div>}

            <button
              type='submit'
              className='w-full py-3 rounded-lg bg-gradient-to-r from-[#fe5b09] to-[#fef9a6] text-white font-bold text-sm uppercase hover:opacity-90 transition-opacity'
            >
              RÚT TIỀN VỀ BANK LIÊN KẾT
            </button>
          </form>
        </div>
      </div>

      {/* LỊCH SỬ RÚT GẦN ĐÂY Section */}
      <div className='border border-[rgba(255,255,255,0.05)] rounded-md bg-[#28282d]'>
        {/* Title */}
        <div className='flex items-center justify-center gap-3 border-b border-[rgba(255,255,255,0.05)] py-5'>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            className='w-[18px] text-[#fe5808]'
            fill='currentColor'
            viewBox='0 0 16 16'
          >
            <path d='M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 1-.5.5h-6a.5.5 0 0 0 0 1h6A1.5 1.5 0 0 0 8.5 9V3.5z'></path>
            <path d='M6.5 1a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-1 0v-3a.5.5 0 0 1 .5-.5zm3 0a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-1 0v-3a.5.5 0 0 1 .5-.5z'></path>
            <path d='M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0M1 8a7 7 0 1 1 14 0A7 7 0 0 1 1 8z'></path>
            <path d='M7.5 6a.5.5 0 0 1 .5.5v3.5a.5.5 0 0 1-1 0V6.5a.5.5 0 0 1 .5-.5'></path>
          </svg>
          <h3 className='dashbox__title text-lg'>LỊCH SỬ RÚT GẦN ĐÂY</h3>
        </div>

        {/* History Table */}
        <div className='p-4'>
          <div className='overflow-x-auto'>
            <table className='w-full min-w-[500px]'>
              <thead>
                <tr className='border-b border-[rgba(255,255,255,0.05)]'>
                  <th className='text-white text-left py-3 px-2 text-sm font-normal'>NGÂN HÀNG</th>
                  <th className='text-white text-left py-3 px-2 text-sm font-normal'>SỐ TÀI KHOẢN</th>
                  <th className='text-white text-left py-3 px-2 text-sm font-normal'>CHỦ TÀI KHOẢN</th>
                  <th className='text-white text-left py-3 px-2 text-sm font-normal'>SỐ TIỀN</th>
                  <th className='text-white text-left py-3 px-2 text-sm font-normal'>THỜI GIAN</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan={5} className='text-center text-gray-500 py-8 text-sm'>
                    Chưa có lịch sử rút tiền
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div
          onClick={() => setIsModalOpen(false)}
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
                <div className='text-white text-center'>Số tiền rút tối thiểu là 100,000₫!</div>

                <button
                  type='button'
                  onClick={() => setIsModalOpen(false)}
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

export default RutTien
