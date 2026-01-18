import logo from '~/assets/tx88.png'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import { AppContext } from '~/contexts/app.context'

const menu = [
  {
    name: 'TRANG CHỦ',
    icon: (
      <svg className='w-[18px]' xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z' />
      </svg>
    ),
    path: '/'
  },
  {
    name: 'ĐỔI MẬT KHẨU',
    icon: (
      <svg className='w-[18px]' xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z' />
      </svg>
    ),
    path: '/doimatkhau'
  },
  {
    name: 'CÀI ĐẶT BANK',
    icon: (
      <svg className='w-[18px]' xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' />
      </svg>
    ),
    path: '/caidatbank'
  },
  {
    name: 'RÚT TIỀN',
    icon: (
      <svg className='w-[18px]' xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' />
      </svg>
    ),
    path: '/ruttien'
  },
  {
    name: 'GIFTCODE',
    icon: (
      <svg className='w-[18px]' xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7' />
      </svg>
    ),
    path: '/giftcode'
  },
  {
    name: 'NHIỆM VỤ NGÀY',
    icon: (
      <svg className='w-[18px]' xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01' />
      </svg>
    ),
    path: '/nhiemvungay'
  },
  {
    name: 'NẠP TIỀN',
    icon: (
      <svg className='w-[18px]' xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z' />
      </svg>
    ),
    path: '/naptien'
  },
  {
    name: 'HỖ TRỢ',
    icon: (
      <svg className='w-[18px]' xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 19l9 2-9-18-9 18 9-2zm0 0v-8' />
      </svg>
    ),
    path: '/hotro'
  }
]

const Sidebar = ({ isShow }: { isShow: boolean }) => {
  const location = useLocation()
  const navigate = useNavigate()
  const { profile, reset } = useContext(AppContext)

  const handleLogout = () => {
    reset()
    navigate('/dangnhap')
  }

  return (
    <div
      style={{
        boxShadow: 'rgba(0, 0, 0, 0.2) 0px 5px 25px 0px'
      }}
      className={`w-[280px] bg-[#2b2b31] fixed z-50 lg:sticky ${isShow ? '-left-0' : '-left-full'} top-0 h-screen transition-all duration-500 flex flex-col`}
    >
      {/* Header with Logo */}
      <div className='relative pb-4 pt-4'>
        <img className='h-[53px] block mx-auto' src={logo} alt='logo' />
        <div
          style={{
            backgroundImage: 'linear-gradient(90deg, rgb(254, 91, 9) 0%, rgb(254, 249, 166) 100%)'
          }}
          className='absolute bottom-0 left-0 w-full h-[2px]'
        ></div>
      </div>

      {/* User Info Section */}
      {profile && (
        <div className='px-4 py-3 bg-[#28282d] border-l-4 border-[#fe5808] mx-4 mb-4'>
          <div className='flex items-center gap-3'>
            <svg
              className='w-5 h-5 text-[#fe5808]'
              xmlns='http://www.w3.org/2000/svg'
              fill='currentColor'
              viewBox='0 0 16 16'
            >
              <path d='M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10c-2.29 0-3.516.68-4.168 1.332-.678.678-.83 1.418-.832 1.664z' />
            </svg>
            <div className='flex-1'>
              <div className='text-gray-400 text-xs'>Xin chào</div>
              <div className='text-white font-medium'>{profile.username}</div>
            </div>
            <button onClick={handleLogout} className='text-white hover:text-[#fe5808] transition-colors'>
              <svg
                className='w-5 h-5'
                xmlns='http://www.w3.org/2000/svg'
                fill='none'
                viewBox='0 0 24 24'
                stroke='currentColor'
              >
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1' />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Navigation Menu */}
      <div className='flex-1 px-4 py-2 text-white text-sm overflow-y-auto'>
        {menu.map((item) => {
          const isActive = location.pathname === item.path
          const isSupport = item.path === '/hotro'

          if (isSupport) {
            return (
              <a
                key={item.path}
                href='https://t.me/chungft'
                target='_blank'
                rel='noopener noreferrer'
                className='flex items-center gap-3 mb-2.5 uppercase h-9 px-2 rounded transition-all duration-300 text-white hover:text-[#fe5808] hover:bg-[rgba(255,255,255,0.05)]'
              >
                {item.icon}
                {item.name}
              </a>
            )
          }

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 mb-2.5 uppercase h-9 px-2 rounded transition-all duration-300 ${isActive
                ? 'text-[#fe5808] bg-[rgba(254,88,8,0.1)]'
                : 'text-white hover:text-[#fe5808] hover:bg-[rgba(255,255,255,0.05)]'
                }`}
            >
              <span className={isActive ? 'text-[#fe5808]' : ''}>{item.icon}</span>
              {item.name}
            </Link>
          )
        })}
      </div>

      {/* Footer */}
      <div className='text-[12px] text-gray-400 pl-6 py-5 border-t border-[rgba(255,255,255,0.05)]'>
        <p>© GAME.BANKAO.XYZ, 2025—2028.</p>
        <p>Create by GAME.BANKAO.XYZ LTD.</p>
      </div>
    </div>
  )
}

export default Sidebar
