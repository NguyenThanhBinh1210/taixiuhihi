import { useState } from 'react'

interface Mission {
  milestone: number
  reward: number
  status: 'chua_dat' | 'da_dat'
}

const NhiemVuNgay = () => {
  const [totalPlay] = useState(0) // Tổng chơi trong ngày

  const missions: Mission[] = [
    { milestone: 100000, reward: 1111, status: 'chua_dat' },
    { milestone: 500000, reward: 5555, status: 'chua_dat' },
    { milestone: 1000000, reward: 11111, status: 'chua_dat' },
    { milestone: 3000000, reward: 33333, status: 'chua_dat' },
    { milestone: 4900000, reward: 55555, status: 'chua_dat' },
    { milestone: 10000000, reward: 111111, status: 'chua_dat' },
    { milestone: 20000000, reward: 222222, status: 'chua_dat' },
    { milestone: 50000000, reward: 666666, status: 'chua_dat' }
  ]

  const formatCurrency = (amount: number) => {
    return amount.toLocaleString('vi-VN')
  }

  return (
    <div className='space-y-6'>
      {/* NHIỆM VỤ NGÀY Section */}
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
              d='M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01'
            />
          </svg>
          <h3 className='dashbox__title text-lg'>NHIỆM VỤ NGÀY</h3>
        </div>

        {/* Content */}
        <div className='p-6'>
          {/* Summary Info */}
          <div className='mb-6 text-center'>
            <div className='text-white text-base mb-2'>
              TỔNG CHƠI TRONG NGÀY: <span className='text-[#fef142]'>{formatCurrency(totalPlay)}</span>
            </div>
            <div className='text-gray-400 text-xs italic'>
              HỆ THỐNG CẬP NHẬT <span className='text-[#fef142]'>TỔNG CHƠI</span> MỖI 1 PHÚT
            </div>
          </div>

          {/* Missions Table */}
          <div className='overflow-x-auto max-w-[562px] mx-auto border border-[rgba(255,255,255,0.05)] rounded-md'>
            <table className='w-full min-w-[500px]'>
              <thead>
                <tr className='border-b-4 border-[rgba(255,255,255,0.05)]'>
                  <th className='text-white text-center py-6 px-4 text-sm font-normal'>MỐC CHƠI</th>
                  <th className='text-white text-center py-6 px-4 text-sm font-normal'>THƯỞNG</th>
                  <th className='text-white text-center py-6 px-4 text-sm font-normal'>TRẠNG THÁI</th>
                </tr>
              </thead>
              <tbody>
                {missions.map((mission, index) => (
                  <tr key={index} className='border-b-4 border-[rgba(255,255,255,0.05)]'>
                    <td className='text-white py-4 px-4 text-sm text-center font-mono'>
                      {formatCurrency(mission.milestone)}
                    </td>
                    <td className='text-white py-4 px-4 text-sm text-center font-mono'>
                      {formatCurrency(mission.reward)}
                    </td>
                    <td className='py-4 px-4 text-sm text-center'>
                      <span
                        className={`inline-block px-3 py-1 rounded text-xs ${mission.status === 'da_dat' ? 'bg-green-600 text-white' : 'bg-[#f266271a] text-white'
                          }`}
                      >
                        {mission.status === 'da_dat' ? 'ĐÃ ĐẠT' : 'CHƯA ĐẠT'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NhiemVuNgay
