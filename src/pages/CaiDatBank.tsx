/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useRef, useEffect } from 'react'

interface Bank {
  code: string
  name: string
  fullName: string
}

const banks: Bank[] = [
  { code: 'ABBANK', name: 'ABBANK', fullName: 'NH TMCP An Bình' },
  { code: 'ACB', name: 'ACB', fullName: 'NH TMCP Á Châu' },
  { code: 'AGRIBANK', name: 'AGRIBANK', fullName: 'NH NN&PTNT Việt Nam' },
  { code: 'BAOVIETBANK', name: 'BAOVIETBANK', fullName: 'NH TMCP Bảo Việt' },
  { code: 'BIDV', name: 'BIDV', fullName: 'NH TMCP Đầu tư và Phát triển Việt Nam' },
  { code: 'DONGABANK', name: 'DONGABANK', fullName: 'NH TMCP Đông Á' },
  { code: 'EXIMBANK', name: 'EXIMBANK', fullName: 'NH TMCP Xuất Nhập khẩu Việt Nam' },
  { code: 'HDBANK', name: 'HDBANK', fullName: 'NH TMCP Phát triển Thành phố Hồ Chí Minh' },
  { code: 'MBBANK', name: 'MBBANK', fullName: 'NH TMCP Quân đội' },
  { code: 'OCB', name: 'OCB', fullName: 'NH TMCP Phương Đông' },
  { code: 'SACOMBANK', name: 'SACOMBANK', fullName: 'NH TMCP Sài Gòn Thương Tín' },
  { code: 'TECHCOMBANK', name: 'TECHCOMBANK', fullName: 'NH TMCP Kỹ thương Việt Nam' },
  { code: 'TPBANK', name: 'TPBANK', fullName: 'NH TMCP Tiên Phong' },
  { code: 'VIETCOMBANK', name: 'VIETCOMBANK', fullName: 'NH TMCP Ngoại Thương Việt Nam' },
  { code: 'VIETINBANK', name: 'VIETINBANK', fullName: 'NH TMCP Công thương Việt Nam' },
  { code: 'VPBANK', name: 'VPBANK', fullName: 'NH TMCP Việt Nam Thịnh Vượng' }
]

const CaiDatBank = () => {
  const [selectedBank, setSelectedBank] = useState<Bank | null>(null)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [accountNumber, setAccountNumber] = useState('')
  const [accountHolderName, setAccountHolderName] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const dropdownRef = useRef<HTMLDivElement>(null)

  const filteredBanks = banks.filter(
    (bank) =>
      bank.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bank.fullName.toLowerCase().includes(searchTerm.toLowerCase())
  )

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false)
        setSearchTerm('')
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const handleSelectBank = (bank: Bank) => {
    setSelectedBank(bank)
    setIsDropdownOpen(false)
    setSearchTerm('')
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!selectedBank) {
      setError('Vui lòng chọn ngân hàng')
      return
    }

    if (!accountNumber.trim()) {
      setError('Vui lòng nhập số tài khoản')
      return
    }

    if (!accountHolderName.trim()) {
      setError('Vui lòng nhập tên chủ tài khoản')
      return
    }

    // Cập nhật thành công
    setSuccess('Cập nhật thông tin ngân hàng thành công!')

    // Reset sau 2 giây
    setTimeout(() => {
      setSuccess('')
    }, 2000)
  }

  return (
    <div className='space-y-6'>
      {/* CÀI ĐẶT BANK TRẢ THƯỞNG Section */}
      <div className='border border-[rgba(255,255,255,0.05)] rounded-md bg-[#28282d]'>
        {/* Title */}
        <div className='flex items-center justify-center gap-3 border-b border-[rgba(255,255,255,0.05)] py-5'>
          <svg
            className='w-[18px] text-[#fe5808]'
            xmlns='http://www.w3.org/2000/svg'
            fill='none'
            viewBox='0 0 24 24'
            stroke='currentColor'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4'
            />
          </svg>
          <h3 className='text-white text-lg font-bold uppercase'>CÀI ĐẶT BANK TRẢ THƯỞNG</h3>
        </div>

        {/* Form */}
        <div className='p-6'>
          <form onSubmit={handleSubmit} className='space-y-4 max-w-md mx-auto'>
            {/* Bank Dropdown */}
            <div className='relative' ref={dropdownRef}>
              <div
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className={`w-full px-4 py-3 rounded-lg bg-[#3a3a40] cursor-pointer flex items-center justify-between ${isDropdownOpen ? 'border-b-2 border-[#fe5808]' : ''
                  } transition-all`}
              >
                <span className={selectedBank ? 'text-white' : 'text-gray-500'}>
                  {selectedBank ? `${selectedBank.name} - ${selectedBank.fullName}` : 'Chọn ngân hàng nhận tiền'}
                </span>
                <svg
                  className={`w-4 h-4 text-[#fe5808] transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}
                  xmlns='http://www.w3.org/2000/svg'
                  fill='none'
                  viewBox='0 0 24 24'
                  stroke='currentColor'
                >
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 9l-7 7-7-7' />
                </svg>
              </div>

              {/* Dropdown Panel */}
              {isDropdownOpen && (
                <div className='absolute z-50 w-full mt-2 bg-[#3a3a40] rounded-lg border border-[rgba(255,255,255,0.1)] shadow-lg max-h-80 overflow-hidden'>
                  {/* Search Input */}
                  <div className='p-3 border-b border-[rgba(255,255,255,0.1)]'>
                    <input
                      type='text'
                      placeholder='Search'
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      onClick={(e) => e.stopPropagation()}
                      className='w-full px-3 py-2 rounded bg-[#2b2b31] text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#fe5b09] text-sm'
                    />
                  </div>

                  {/* Bank List */}
                  <div className='max-h-60 overflow-y-auto'>
                    <div
                      onClick={() => handleSelectBank(null as any)}
                      className='px-4 py-2 text-[#fef142] hover:bg-[rgba(255,255,255,0.05)] cursor-pointer text-sm'
                    >
                      Chọn ngân hàng nhận tiền
                    </div>
                    {filteredBanks.map((bank) => (
                      <div
                        key={bank.code}
                        onClick={() => handleSelectBank(bank)}
                        className={`px-4 py-2 hover:bg-[rgba(255,255,255,0.05)] cursor-pointer text-sm ${selectedBank?.code === bank.code ? 'text-[#fef142] bg-[rgba(254,88,8,0.1)]' : 'text-white'
                          }`}
                      >
                        {bank.name} - {bank.fullName}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Account Number */}
            <div>
              <input
                type='text'
                placeholder='Nhập Số Tài Khoản'
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                className='w-full px-4 py-3 rounded-lg bg-[#3a3a40] text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#fe5b09] transition-all'
              />
            </div>

            {/* Account Holder Name */}
            <div>
              <input
                type='text'
                placeholder='Nhập Tên Chủ Tài Khoản'
                value={accountHolderName}
                onChange={(e) => setAccountHolderName(e.target.value)}
                className='w-full px-4 py-3 rounded-lg bg-[#3a3a40] text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#fe5b09] transition-all'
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
              CẬP NHẬT
            </button>

            {/* Disclaimer */}
            <div className='text-white text-xs text-center pt-2'>
              LƯU Ý: TÀI KHOẢN <span className='text-[#fe5808]'>BANK</span> CỦA BẠN TỰ ĐỘNG Ở CHẾ ĐỘ{' '}
              <span className='text-[#fe5808]'>BẢO VỆ</span> SAU KHI BẠN CẬP NHẬT.
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default CaiDatBank
