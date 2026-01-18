import Sidebar from '~/components/layouts/Sidebar'
import { LayoutPropsInterface } from '~/types/base.type'
import logo from '~/assets/tx88.png'
import { useState } from 'react'
const HomeLayout = ({ children }: LayoutPropsInterface) => {
  const [showMenu, setShowMenu] = useState<boolean>(false)
  const toogleMenu = () => {
    setShowMenu(!showMenu)
  }
  return (
    <div>
      <div className='p-4 bg-[#2b2b31] lg:hidden flex justify-between items-center  fixed top-0 left-0 right-0 z-50'>
        <img src={logo} alt='' className='w-[160px]' />
        <button onClick={toogleMenu} className='text-white '>
          {!showMenu ? (
            <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='currentColor' className='size-8'>
              <path
                fillRule='evenodd'
                d='M3 6.75A.75.75 0 0 1 3.75 6h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 6.75ZM3 12a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 12Zm0 5.25a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75Z'
                clipRule='evenodd'
              />
            </svg>
          ) : (
            <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='currentColor' className='size-8'>
              <path
                fillRule='evenodd'
                d='M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z'
                clipRule='evenodd'
              />
            </svg>
          )}
        </button>
        <div
          className='absolute h-[2px] w-full bottom-0 left-0'
          style={{
            backgroundImage: 'linear-gradient(90deg, #fe5b09 0%, #fef9a6 100%)'
          }}
        ></div>
      </div>
      <div className='flex bg-[#2b2b31] w-full min-h-screen pt-20 lg:pt-0'>
        <div>
          <Sidebar isShow={showMenu} />
        </div>
        <div className='w-full px-3 py-6 '>
          <div className='max-[1320px] 2xl:w-[1298px] mx-auto  '>{children}</div>
        </div>
      </div>
    </div>
  )
}

export default HomeLayout
