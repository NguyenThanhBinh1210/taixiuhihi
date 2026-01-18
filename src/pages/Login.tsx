import { Link, useNavigate } from 'react-router-dom'
import { useState, useContext } from 'react'
import logo from '~/assets/tx88.png'
import { AppContext } from '~/contexts/app.context'
import { setAccesTokenToLS, setProfileFromLS } from '~/utils/auth'

const Login = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { setIsAuthenticated, setProfile } = useContext(AppContext)

  const handleLogin = () => {
    // Reset error
    setError('')

    // Validation: kiểm tra username và password không rỗng
    if (!username.trim() || !password.trim()) {
      setError('Vui lòng nhập đầy đủ thông tin đăng nhập')
      return
    }

    // Đăng nhập giả - chấp nhận bất kỳ username và password nào
    // Tạo token giả
    const fakeToken = `fake_token_${Date.now()}_${Math.random().toString(36).substring(7)}`

    // Tạo profile giả
    const fakeProfile = {
      name: username,
      username: username,
      email: `${username}@example.com`
    }

    // Lưu vào localStorage
    setAccesTokenToLS(fakeToken)
    setProfileFromLS(fakeProfile)

    // Cập nhật context
    setIsAuthenticated(true)
    setProfile(fakeProfile)

    // Chuyển hướng đến trang nạp tiền
    navigate('/naptien')
  }

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleLogin()
    }
  }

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
                  onKeyPress={handleKeyPress}
                  className='w-full px-4 py-3 rounded-lg bg-[#3a3a40] text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#fe5b09] transition-all'
                />
              </div>
              <div>
                <input
                  type='password'
                  placeholder='Nhập mật khẩu'
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className='w-full px-4 py-3 rounded-lg bg-[#3a3a40] text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#fe5b09] transition-all'
                />
              </div>
              {error && <div className='text-red-500 text-sm text-center'>{error}</div>}
            </div>

            {/* Login button */}
            <button
              onClick={handleLogin}
              className='w-full py-3 rounded-lg bg-gradient-to-r from-[#fe5b09] to-[#fef9a6] text-white font-bold text-sm uppercase mb-6 hover:opacity-90 transition-opacity'
            >
              ĐĂNG NHẬP
            </button>

            {/* Registration link */}
            <div className='text-center'>
              <span className='text-gray-500'>Chưa có tài khoản? </span>
              <Link to='/dangky' className='text-[#fef9a6] hover:text-[#fe5b09] transition-colors font-medium'>
                Đăng ký!
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
