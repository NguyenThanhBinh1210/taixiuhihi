import { useState } from 'react'

const DoiMatKhau = () => {
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    // Validation
    if (!currentPassword.trim() || !newPassword.trim() || !confirmPassword.trim()) {
      setError('Vui lòng nhập đầy đủ thông tin')
      return
    }

    if (newPassword !== confirmPassword) {
      setError('Mật khẩu mới và nhập lại mật khẩu không khớp')
      return
    }

    if (newPassword.length < 6) {
      setError('Mật khẩu mới phải có ít nhất 6 ký tự')
      return
    }

    // Đổi mật khẩu giả - chỉ cần validation thành công
    setSuccess('Đổi mật khẩu thành công!')
    
    // Reset form sau 2 giây
    setTimeout(() => {
      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')
      setSuccess('')
    }, 2000)
  }

  return (
    <div className='space-y-6'>
      {/* ĐỔI MẬT KHẨU Section */}
      <div className='border border-[rgba(255,255,255,0.05)] rounded-md bg-[#28282d]'>
        {/* Title */}
        <div className='flex items-center justify-center gap-3 border-b border-[rgba(255,255,255,0.05)] py-5'>
          <svg
            className='w-[18px] text-[#fe5808]'
            xmlns='http://www.w3.org/2000/svg'
            fill='currentColor'
            viewBox='0 0 16 16'
          >
            <path d='M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10c-2.29 0-3.516.68-4.168 1.332-.678.678-.83 1.418-.832 1.664z' />
          </svg>
          <h3 className='text-white text-lg font-bold uppercase'>ĐỔI MẬT KHẨU</h3>
        </div>

        {/* Form */}
        <div className='p-6'>
          <form onSubmit={handleSubmit} className='space-y-4 max-w-md mx-auto'>
            {/* Current Password */}
            <div>
              <input
                type='password'
                placeholder='Mật khẩu hiện tại'
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className='w-full px-4 py-3 rounded-lg bg-[#3a3a40] text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#fe5b09] transition-all'
              />
            </div>

            {/* New Password */}
            <div>
              <input
                type='password'
                placeholder='Mật khẩu mới'
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className='w-full px-4 py-3 rounded-lg bg-[#3a3a40] text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#fe5b09] transition-all'
              />
            </div>

            {/* Confirm Password */}
            <div>
              <input
                type='password'
                placeholder='Nhập lại mật khẩu'
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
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
          </form>
        </div>
      </div>
    </div>
  )
}

export default DoiMatKhau

