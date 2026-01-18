import { useState } from 'react'

const NapTien = () => {
  const [copied, setCopied] = useState<string | null>(null)

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text)
    setCopied(type)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <div className='space-y-6 '>
      {/* THÔNG TIN CHUYỂN KHOẢN Section */}
      <div className='border border-[rgba(255,255,255,0.05)] rounded-md bg-[#28282d]'>
        {/* Title */}
        <div className='flex items-center justify-center gap-3 border-b border-[rgba(255,255,255,0.05)] py-5'>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            className='w-[18px] text-[#fe5808]'
            fill='currentColor'
            viewBox='0 0 16 16'
          >
            <path d='M0 1a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1zm1 0v14h14V1zm2 2h10v1H3zm0 2h10v1H3zm0 2h10v1H3zm0 2h7v1H3z'></path>
          </svg>
          <h3 className='dashbox__title text-lg'>THÔNG TIN CHUYỂN KHOẢN</h3>
        </div>

        {/* Transfer Details Table */}
        <div className='p-4'>
          <div className='overflow-x-auto'>
            <table className='w-full min-w-[500px]'>
              <thead>
                <tr className='border-b border-[rgba(255,255,255,0.05)]'>
                  <th className='text-white text-left py-3 px-2 text-sm font-normal'>BANK</th>
                  <th className='text-white text-left py-3 px-2 text-sm font-normal'>TÀI KHOẢN</th>
                  <th className='text-white text-left py-3 px-2 text-sm font-normal'>TÊN CTK</th>
                  <th className='text-white text-left py-3 px-2 text-sm font-normal'>NỘI DUNG</th>
                  <th className='text-white text-left py-3 px-2 text-sm font-normal'>MÃ QR</th>
                </tr>
              </thead>
              <tbody>
                <tr className='border-b border-[rgba(255,255,255,0.05)]'>
                  <td className='text-[#fef142] py-3 px-2 text-sm'>ACB</td>
                  <td className='py-3 px-2 text-sm'>
                    <div className='flex items-center gap-2'>
                      <span className='text-[#fef142]'>***911</span>
                      <button
                        onClick={() => handleCopy('***911', 'account')}
                        className='text-[#fe5808] hover:opacity-80 transition-opacity'
                      >
                        {copied === 'account' ? (
                          <svg
                            xmlns='http://www.w3.org/2000/svg'
                            className='w-4 h-4'
                            fill='none'
                            viewBox='0 0 24 24'
                            stroke='currentColor'
                          >
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 13l4 4L19 7' />
                          </svg>
                        ) : (
                          <svg
                            xmlns='http://www.w3.org/2000/svg'
                            className='w-4 h-4'
                            fill='none'
                            viewBox='0 0 24 24'
                            stroke='currentColor'
                          >
                            <path
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth={2}
                              d='M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z'
                            />
                          </svg>
                        )}
                      </button>
                    </div>
                  </td>
                  <td className='text-white py-3 px-2 text-sm'>NGUYEN VAN HUY</td>
                  <td className='py-3 px-2 text-sm'>
                    <div className='flex items-center gap-2'>
                      <span className='text-[#fef142]'>NAPTIEN106</span>
                      <button
                        onClick={() => handleCopy('NAPTIEN106', 'content')}
                        className='text-[#fe5808] hover:opacity-80 transition-opacity'
                      >
                        {copied === 'content' ? (
                          <svg
                            xmlns='http://www.w3.org/2000/svg'
                            className='w-4 h-4'
                            fill='none'
                            viewBox='0 0 24 24'
                            stroke='currentColor'
                          >
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 13l4 4L19 7' />
                          </svg>
                        ) : (
                          <svg
                            xmlns='http://www.w3.org/2000/svg'
                            className='w-4 h-4'
                            fill='none'
                            viewBox='0 0 24 24'
                            stroke='currentColor'
                          >
                            <path
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth={2}
                              d='M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z'
                            />
                          </svg>
                        )}
                      </button>
                    </div>
                  </td>
                  <td className='py-3 px-2 text-sm'>
                    <button className='text-[#fe5808] hover:opacity-80 transition-opacity'>
                      <svg
                        xmlns='http://www.w3.org/2000/svg'
                        className='w-5 h-5'
                        fill='none'
                        viewBox='0 0 24 24'
                        stroke='currentColor'
                      >
                        <path
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          strokeWidth={2}
                          d='M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z'
                        />
                      </svg>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Instructions */}
          <div className='mt-6 space-y-3 text-sm'>
            <div className='flex items-center gap-2'>
              <span className='text-white'>CÚ PHÁP NẠP TIỀN -&gt; </span>
              <span className='text-[#fef142]'>NAPTIEN106</span>
              <button
                onClick={() => handleCopy('NAPTIEN106', 'syntax')}
                className='text-[#fe5808] hover:opacity-80 transition-opacity ml-1'
              >
                {copied === 'syntax' ? (
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    className='w-4 h-4'
                    fill='none'
                    viewBox='0 0 24 24'
                    stroke='currentColor'
                  >
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 13l4 4L19 7' />
                  </svg>
                ) : (
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    className='w-4 h-4'
                    fill='none'
                    viewBox='0 0 24 24'
                    stroke='currentColor'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z'
                    />
                  </svg>
                )}
              </button>
            </div>
            <div className='text-gray-200'>
              VUI LÒNG KHÔNG SỬ DỤNG <span className='text-[#fef142]'>VÍ ĐIỆN TỬ</span> ĐỂ NẠP TIỀN
            </div>
            <div className='text-gray-200'>
              TIỀN NẠP VÀO SẼ ĐƯỢC SỬ DỤNG ĐỂ CHƠI <span className='text-green-500'>TÀI XỈU</span>
            </div>
          </div>
        </div>
      </div>

      {/* LỊCH SỬ NẠP GẦN ĐÂY Section */}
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
          <h3 className='dashbox__title text-lg'>LỊCH SỬ NẠP GẦN ĐÂY</h3>
        </div>

        {/* History Table */}
        <div className='p-4'>
          <div className='overflow-x-auto'>
            <table className='w-full min-w-[500px]'>
              <thead>
                <tr className='border-b border-[rgba(255,255,255,0.05)]'>
                  <th className='text-white text-left py-3 px-2 text-sm font-normal'>ID</th>
                  <th className='text-white text-left py-3 px-2 text-sm font-normal'>SỐ TIỀN</th>
                  <th className='text-white text-left py-3 px-2 text-sm font-normal'>MÃ GIAO DỊCH</th>
                  <th className='text-white text-left py-3 px-2 text-sm font-normal'>CHI TIẾT</th>
                  <th className='text-white text-left py-3 px-2 text-sm font-normal'>THỜI GIAN</th>
                  <th className='text-white text-left py-3 px-2 text-sm font-normal'>TRẠNG THÁI</th>
                  <th className='text-white text-left py-3 px-2 text-sm font-normal'>GHI CHÚ</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan={7} className='text-center text-gray-500 py-8 text-sm'>
                    Chưa có lịch sử nạp tiền
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NapTien
