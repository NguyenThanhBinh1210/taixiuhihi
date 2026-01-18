import { Link } from 'react-router-dom'
import { useState } from 'react'
import logo from '~/assets/tx88.png'

const Register = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  return (
    <div className='bg-[#2b2b31] min-h-screen flex items-center justify-center'>
      <div className=' flex flex-col w-[440px] bg-[#28282d] rounded-lg'>
        {/* Top gradient line */}
        <div className='h-1 w-full bg-gradient-to-r rounded-t-lg from-[#fe5b09] via-[#ff8c00] to-[#fef9a6]'></div>

        {/* Main content */}
        <div className='flex-1 flex items-center justify-center px-4 py-8'>
          <div className='w-full max-w-md'>
            {/* Logo */}
            <div className='flex justify-center mb-8'>
              <div className='relative'>
                <img src={logo} alt='TX88' className='h-16 object-contain' />
              </div>
            </div>

            {/* Input fields */}
            <div className='space-y-4 mb-6'>
              <div>
                <input
                  type='text'
                  placeholder='Nhập tên tài khoản'
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className='w-full px-4 py-3 rounded-lg bg-[#3a3a40] text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#fe5b09] transition-all'
                />
              </div>
              <div>
                <input
                  type='password'
                  placeholder='Nhập mật khẩu'
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className='w-full px-4 py-3 rounded-lg bg-[#3a3a40] text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#fe5b09] transition-all'
                />
              </div>
              <div>
                <input
                  type='password'
                  placeholder='Nhập lại mật khẩu'
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className='w-full px-4 py-3 rounded-lg bg-[#3a3a40] text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#fe5b09] transition-all'
                />
              </div>
            </div>

            {/* Login button */}
            <button className='text-sm w-full py-3 rounded-lg bg-gradient-to-r from-[#fe5b09] to-[#fef9a6] text-white font-bold  uppercase mb-6 hover:opacity-90 transition-opacity'>
              ĐĂNG KÝ
            </button>

            {/* Registration link */}
            <div className='text-center'>
              <span className='text-gray-500'>Đã có tài khoản? </span>
              <Link to='/dangnhap' className='text-[#fef9a6] hover:text-[#fe5b09] transition-colors font-medium'>
                Đăng nhập!
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register
