import { Link } from 'react-router-dom'
import { useState, useRef, useEffect } from 'react'
import loading from '~/assets/dice-loading.svg'
import dice1 from '~/assets/dice-1.svg'
import dice2 from '~/assets/dice-2.svg'
import dice3 from '~/assets/dice-3.svg'
import dice4 from '~/assets/dice-4.svg'
import dice5 from '~/assets/dice-5.svg'
import dice6 from '~/assets/dice-6.svg'

const diceImages = [dice1, dice2, dice3, dice4, dice5, dice6]

const Home = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [selectedCommand, setSelectedCommand] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [betAmount, setBetAmount] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalMessage, setModalMessage] = useState('')
  const [countdown, setCountdown] = useState(45)
  const [showCountdown, setShowCountdown] = useState(true)
  const [showLoading, setShowLoading] = useState(false)
  const [diceResults, setDiceResults] = useState<number[]>([0, 0, 0])
  const [revealedDice, setRevealedDice] = useState<boolean[]>([false, false, false])
  const [betResult, setBetResult] = useState<{ win: boolean; message: string } | null>(null)
  const [currentBets, setCurrentBets] = useState<Array<{ command: string; amount: string }>>([])
  const dropdownRef = useRef<HTMLDivElement>(null)

  const bettingCommands = [
    { value: 'tai', label: 'TÀI [x1.98]' },
    { value: 'xiu', label: 'XỈU [x1.98]' }
  ]

  const filteredCommands = bettingCommands.filter((cmd) =>
    cmd.label.toLowerCase().includes(searchTerm.toLowerCase())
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

  // Countdown timer
  useEffect(() => {
    if (showCountdown && countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1)
      }, 1000)
      return () => clearTimeout(timer)
    } else if (showCountdown && countdown === 0) {
      // Countdown finished, show loading
      setShowCountdown(false)
      setShowLoading(true)
      // Reset dice results
      setDiceResults([0, 0, 0])
      setRevealedDice([false, false, false])
    }
  }, [countdown, showCountdown])

  // Show loading for 10 seconds, then reveal dice results
  useEffect(() => {
    if (showLoading) {
      // Wait 10 seconds, then start revealing dice
      const revealTimer = setTimeout(() => {
        // Generate random dice results (1-6)
        const results = [
          Math.floor(Math.random() * 6) + 1,
          Math.floor(Math.random() * 6) + 1,
          Math.floor(Math.random() * 6) + 1
        ]
        setDiceResults(results)

        // Calculate sum and determine result
        const sum = results[0] + results[1] + results[2]
        const actualResult = sum >= 11 && sum <= 17 ? 'TÀI' : sum >= 4 && sum <= 10 ? 'XỈU' : ''

        // Check bets and determine win/lose
        if (currentBets.length > 0 && actualResult) {
          const hasWin = currentBets.some((bet) => {
            const betType = bet.command.includes('TÀI') ? 'TÀI' : bet.command.includes('XỈU') ? 'XỈU' : ''
            return betType === actualResult
          })

          if (hasWin) {
            setBetResult({ win: true, message: `Bạn đã thắng! Kết quả: ${actualResult}` })
          } else {
            setBetResult({ win: false, message: `Bạn đã thua! Kết quả: ${actualResult}` })
          }
        }

        // Reveal dice one by one with delay
        setTimeout(() => {
          setRevealedDice([true, false, false])
        }, 500)

        setTimeout(() => {
          setRevealedDice([true, true, false])
        }, 1000)

        setTimeout(() => {
          setRevealedDice([true, true, true])
          // After all dice revealed, wait 5 seconds then reset
          setTimeout(() => {
            setShowLoading(false)
            setShowCountdown(true)
            setCountdown(45)
            setBetResult(null)
            setCurrentBets([])
          }, 5000)
        }, 1500)
      }, 10000)

      return () => clearTimeout(revealTimer)
    }
  }, [showLoading, currentBets])

  // Calculate circumference for SVG circle (2 * π * r, r = 45)
  const circumference = 2 * Math.PI * 45
  // Calculate strokeDashoffset: when countdown decreases, circle shrinks
  // When countdown = 45, strokeDashoffset = 0 (full circle)
  // When countdown = 0, strokeDashoffset = circumference (empty circle)
  const strokeDashoffset = ((45 - countdown) / 45) * circumference

  const handleSelectCommand = (command: { value: string; label: string }) => {
    setSelectedCommand(command.label)
    setIsDropdownOpen(false)
    setSearchTerm('')
  }

  const handlePlaceBet = () => {
    // Kiểm tra nếu đã hết thời gian đặt cược
    if (!showCountdown) {
      setModalMessage('Đã hết thời gian đặt cược!')
      setIsModalOpen(true)
      return
    }

    if (!selectedCommand) {
      setModalMessage('Vui lòng chọn lệnh cược!')
      setIsModalOpen(true)
      return
    }

    if (!betAmount.trim()) {
      setModalMessage('Vui lòng nhập số tiền cược!')
      setIsModalOpen(true)
      return
    }

    // Lưu cược vào danh sách
    setCurrentBets([...currentBets, { command: selectedCommand, amount: betAmount }])

    // Hiển thị thông báo đặt cược thành công
    setModalMessage(`Đặt cược thành công! ${selectedCommand} - ${betAmount} VND`)
    setIsModalOpen(true)

    // Reset form
    setSelectedCommand(null)
    setBetAmount('')

    // Xử lý đặt cược thành công
    console.log('Đặt cược:', { command: selectedCommand, amount: betAmount })
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setModalMessage('')
  }

  // Sample data for betting history
  const bettingHistory = [
    { selected: 'X', transactionCode: 'XX642', amount: 10000, result: 'LOSE', payout: 0, time: '2026-01-17 14:23:45' },
    {
      selected: 'T',
      transactionCode: 'XX156',
      amount: 1000000,
      result: 'WIN',
      payout: 990000,
      time: '2026-01-17 13:15:30'
    },
    { selected: 'X', transactionCode: 'XX424', amount: 500000, result: 'LOSE', payout: 0, time: '2026-01-17 12:08:22' },
    {
      selected: 'T',
      transactionCode: 'XX789',
      amount: 40000,
      result: 'WIN',
      payout: 19800,
      time: '2026-01-16 18:45:10'
    },
    { selected: 'X', transactionCode: 'XX321', amount: 200000, result: 'LOSE', payout: 0, time: '2026-01-16 15:30:55' },
    {
      selected: 'T',
      transactionCode: 'XX555',
      amount: 80000,
      result: 'WIN',
      payout: 79200,
      time: '2026-01-16 11:20:33'
    },
    { selected: 'X', transactionCode: 'XX888', amount: 100000, result: 'LOSE', payout: 0, time: '2026-01-15 20:10:15' },
    {
      selected: 'T',
      transactionCode: 'XX111',
      amount: 40000,
      result: 'WIN',
      payout: 39600,
      time: '2026-01-15 16:55:42'
    },
    { selected: 'X', transactionCode: 'XX999', amount: 50000, result: 'LOSE', payout: 0, time: '2026-01-15 14:12:28' },
    {
      selected: 'T',
      transactionCode: 'XX222',
      amount: 60000,
      result: 'WIN',
      payout: 59400,
      time: '2026-01-15 10:05:19'
    }
  ]

  const formatCurrency = (amount: number) => {
    return amount.toLocaleString('vi-VN')
  }
  return (
    <div className=''>
      <div className=' border-[rgba(255,255,255,0.05)] border  rounded-md bg-[#28282d]'>
        <div className='flex items-center justify-center gap-3 border-b border-[rgba(255,255,255,0.05)] '>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            className='w-[18px] text-[#fe5808]'
            fill='currentColor'
            viewBox='0 0 16 16'
          >
            <path d='M13 1a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2zM3 0a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V3a3 3 0 0 0-3-3z'></path>
            <path d='M5.5 4a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0m8 0a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0m0 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0m-8 0a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0m4-4a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0'></path>
          </svg>{' '}
          <h3 className=' dashbox__title text-lg py-5  '>CHƠI TÀI XỈU </h3>
        </div>
        <div className='text-sm py-6'>
          <p className='text-center text-white uppercase mb-4'>Thông tin bàn cược</p>
          <div className='flex justify-center gap-2 items-center'>
            <div className='bg-[rgba(254,88,8,0.1)] text-[#fef142] text-xs px-2.5 rounded-md py-1.5 '>10,000</div>
            <div className='bg-[rgba(254,88,8,0.1)] text-white text-xs px-2.5 rounded-md py-1.5 '>1,000,000,000</div>
            <div className='bg-[rgba(254,88,8,0.1)] text-[#fef142] text-xs px-2.5 rounded-md py-1.5 '>x1.98</div>
            <div className='bg-[rgba(254,88,8,0.1)]  text-xs px-2.5 rounded-md py-1.5 flex items-center justify-center gap-1 cursor-pointer text-[#fe5808]'>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                viewBox='0 0 24 24'
                stroke-width='2'
                fill='currentColor'
                className='w-[17px]'
              >
                <path stroke='none' d='M0 0h24v24H0z' fill='none'></path>
                <path d='M15 10l-4 4 6 6 4-16-18 7 4 2 2 6 3-4'></path>
              </svg>
              Xem KQ
            </div>
          </div>
        </div>
        {showLoading && (
          <>
            <div className='flex justify-center items-center gap-4 mb-4'>
              <img className='h-[80px]' src={revealedDice[0] ? diceImages[diceResults[0] - 1] : loading} alt='dice 1' />
              <img className='h-[80px]' src={revealedDice[1] ? diceImages[diceResults[1] - 1] : loading} alt='dice 2' />
              <img className='h-[80px]' src={revealedDice[2] ? diceImages[diceResults[2] - 1] : loading} alt='dice 3' />
            </div>
            {betResult && revealedDice[2] && (
              <div className='text-center mb-4'>
                <div
                  className={`inline-block px-6 py-3 rounded-lg text-white font-bold text-lg ${betResult.win ? 'bg-green-600' : 'bg-red-600'
                    }`}
                >
                  {betResult.message}
                </div>
              </div>
            )}
          </>
        )}
        {showCountdown && (
          <div className='flex justify-center items-center my-4'>
            <div className='relative w-32 h-32'>
              {/* Circular Progress */}
              <svg className='transform -rotate-90 w-32 h-32'>
                {/* Background circle */}
                <circle cx='64' cy='64' r='45' stroke='#2b2b31' strokeWidth='8' fill='none' />
                {/* Progress circle */}
                <circle
                  cx='64'
                  cy='64'
                  r='45'
                  stroke='#ff8a00'
                  strokeWidth='8'
                  fill='none'
                  strokeLinecap='round'
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  className='transition-all duration-1000 ease-linear'
                />
              </svg>
              {/* Countdown number */}
              <div className='absolute inset-0 flex items-center justify-center'>
                <span className='text-[#fff1a8] text-3xl font-bold'>{countdown}</span>
              </div>
            </div>
          </div>
        )}
        <div className='flex items-center justify-around'>
          <div>
            <p className='grd-txt dashbox__title font-semibold text-center' style={{ fontSize: 25 }}>
              TÀI
            </p>
            <span className='stats-tai-sum code-num fw-bold text-yellow-300 text-[16px]'>0 VND</span>
            <br />
            <div className=' flex justify-center items-center gap-2 stats-tai-count text-[#adb5bd]'>
              {' '}
              <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='currentColor' className='size-5'>
                <path
                  fillRule='evenodd'
                  d='M8.25 6.75a3.75 3.75 0 1 1 7.5 0 3.75 3.75 0 0 1-7.5 0ZM15.75 9.75a3 3 0 1 1 6 0 3 3 0 0 1-6 0ZM2.25 9.75a3 3 0 1 1 6 0 3 3 0 0 1-6 0ZM6.31 15.117A6.745 6.745 0 0 1 12 12a6.745 6.745 0 0 1 6.709 7.498.75.75 0 0 1-.372.568A12.696 12.696 0 0 1 12 21.75c-2.305 0-4.47-.612-6.337-1.684a.75.75 0 0 1-.372-.568 6.787 6.787 0 0 1 1.019-4.38Z'
                  clipRule='evenodd'
                />
                <path d='M5.082 14.254a8.287 8.287 0 0 0-1.308 5.135 9.687 9.687 0 0 1-1.764-.44l-.115-.04a.563.563 0 0 1-.373-.487l-.01-.121a3.75 3.75 0 0 1 3.57-4.047ZM20.226 19.389a8.287 8.287 0 0 0-1.308-5.135 3.75 3.75 0 0 1 3.57 4.047l-.01.121a.563.563 0 0 1-.373.486l-.115.04c-.567.2-1.156.349-1.764.441Z' />
              </svg>
              0
            </div>
          </div>
          <div>
            <p className='grd-txt dashbox__title font-semibold text-center' style={{ fontSize: 25 }}>
              XỈU
            </p>
            <span className='stats-xiu-sum code-num fw-bold text-yellow-300 text-[16px]'>0 VND</span>
            <br />
            <div className=' flex justify-center items-center gap-2 stats-xiu-count text-[#adb5bd]'>
              <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='currentColor' className='size-5'>
                <path
                  fillRule='evenodd'
                  d='M8.25 6.75a3.75 3.75 0 1 1 7.5 0 3.75 3.75 0 0 1-7.5 0ZM15.75 9.75a3 3 0 1 1 6 0 3 3 0 0 1-6 0ZM2.25 9.75a3 3 0 1 1 6 0 3 3 0 0 1-6 0ZM6.31 15.117A6.745 6.745 0 0 1 12 12a6.745 6.745 0 0 1 6.709 7.498.75.75 0 0 1-.372.568A12.696 12.696 0 0 1 12 21.75c-2.305 0-4.47-.612-6.337-1.684a.75.75 0 0 1-.372-.568 6.787 6.787 0 0 1 1.019-4.38Z'
                  clipRule='evenodd'
                />
                <path d='M5.082 14.254a8.287 8.287 0 0 0-1.308 5.135 9.687 9.687 0 0 1-1.764-.44l-.115-.04a.563.563 0 0 1-.373-.487l-.01-.121a3.75 3.75 0 0 1 3.57-4.047ZM20.226 19.389a8.287 8.287 0 0 0-1.308-5.135 3.75 3.75 0 0 1 3.57 4.047l-.01.121a.563.563 0 0 1-.373.486l-.115.04c-.567.2-1.156.349-1.764.441Z' />
              </svg>
              0
            </div>
          </div>
        </div>
        <div className='text-white text-center text-sm py-4'>
          PHIÊN HIỆN TẠI <span className='text-[#00F0CC]'>#8417</span>
        </div>
        <p className='flex justify-center items-center text-white py-3 pb-6 border-b border-[rgba(255,255,255,0.05)]'>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            fill='currentColor'
            style={{ width: 20, margin: '0 5px' }}
            viewBox='0 0 16 16'
          >
            <title>9</title>
            <path d='M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16' />
          </svg>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            fill='#fef142'
            style={{ width: 20, margin: '0 5px' }}
            viewBox='0 0 16 16'
          >
            <title>16</title>
            <circle cx={8} cy={8} r={8} />
          </svg>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            fill='#fef142'
            style={{ width: 20, margin: '0 5px' }}
            viewBox='0 0 16 16'
          >
            <title>11</title>
            <circle cx={8} cy={8} r={8} />
          </svg>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            fill='currentColor'
            style={{ width: 20, margin: '0 5px' }}
            viewBox='0 0 16 16'
          >
            <title>5</title>
            <path d='M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16' />
          </svg>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            fill='currentColor'
            style={{ width: 20, margin: '0 5px' }}
            viewBox='0 0 16 16'
          >
            <title>10</title>
            <path d='M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16' />
          </svg>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            fill='currentColor'
            style={{ width: 20, margin: '0 5px' }}
            viewBox='0 0 16 16'
          >
            <title>8</title>
            <path d='M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16' />
          </svg>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            fill='currentColor'
            style={{ width: 20, margin: '0 5px' }}
            viewBox='0 0 16 16'
          >
            <title>7</title>
            <path d='M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16' />
          </svg>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            fill='currentColor'
            style={{ width: 20, margin: '0 5px' }}
            viewBox='0 0 16 16'
          >
            <title>10</title>
            <path d='M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16' />
          </svg>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            fill='#fef142'
            style={{ width: 20, margin: '0 5px' }}
            viewBox='0 0 16 16'
          >
            <title>11</title>
            <circle cx={8} cy={8} r={8} />
          </svg>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            fill='#fef142'
            style={{ width: 20, margin: '0 5px' }}
            viewBox='0 0 16 16'
          >
            <title>13</title>
            <circle cx={8} cy={8} r={8} />
          </svg>
        </p>
        <div className='flex items-center justify-center gap-2 mb-8 text-[16px] text-white pt-6'>
          SỐ DƯ: <span className='text-yellow-300'>0</span> VND{' '}
          <button className='text-yellow-300'>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              width={19}
              height={19}
              style={{ position: 'relative', top: '-1px' }}
              fill='currentColor'
              className='bi bi-arrow-clockwise'
              viewBox='0 0 16 16'
            >
              <path fillRule='evenodd' d='M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2z' />
              <path d='M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466' />
            </svg>
          </button>
          <Link
            to={'/ruttien'}
            className='flex items-center justify-center gap-2 text-[#00F0CC] hover:text-yellow-300 transition-all duration-300'
          >
            <svg
              xmlns='http://www.w3.org/2000/svg'
              width={17}
              height={17}
              style={{ position: 'relative', top: '-2px' }}
              fill='currentColor'
              className='bi bi-bag-plus-fill'
              viewBox='0 0 16 16'
            >
              <path
                fillRule='evenodd'
                d='M10.5 3.5a2.5 2.5 0 0 0-5 0V4h5zm1 0V4H15v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V4h3.5v-.5a3.5 3.5 0 1 1 7 0M8.5 8a.5.5 0 0 0-1 0v1.5H6a.5.5 0 0 0 0 1h1.5V12a.5.5 0 0 0 1 0v-1.5H10a.5.5 0 0 0 0-1H8.5z'
              />
            </svg>
            NẠP/RÚT
          </Link>
        </div>
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-3 px-10 lg:px-20 mb-5 mt-5'>
          <div className='relative h-10' ref={dropdownRef}>
            <div
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className='hover:border-[#fe5b09] h-full border bg-[#2b2b31] border-transparent transition-all flex items-center px-3 cursor-pointer'
            >
              <span className='text-white text-sm flex-1'>{selectedCommand || '--Chọn lệnh cược--'}</span>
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
              <div className='absolute z-50 w-full mt-1 bg-[#3a3a40] rounded-lg border border-[rgba(255,255,255,0.1)] shadow-lg overflow-hidden'>
                {/* Header */}
                <div className='flex items-center justify-between px-4 py-3 border-b border-[rgba(255,255,255,0.1)]'>
                  <span className='text-white text-sm font-bold uppercase'>-- CHỌN LỆNH CƯỢC --</span>
                  <svg
                    className='w-4 h-4 text-[#fe5808]'
                    xmlns='http://www.w3.org/2000/svg'
                    fill='none'
                    viewBox='0 0 24 24'
                    stroke='currentColor'
                  >
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 15l7-7 7 7' />
                  </svg>
                </div>

                {/* Gradient line */}
                <div className='h-1 w-full bg-gradient-to-r from-[#fe5b09] via-[#ff8c00] to-[#fef9a6]'></div>

                {/* Search Input */}
                <div className='p-3 border-b border-[rgba(255,255,255,0.1)]'>
                  <input
                    type='text'
                    placeholder='Search'
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onClick={(e) => e.stopPropagation()}
                    className='w-full px-3 py-2 rounded bg-[#2b2b31] text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#fe5b09] text-sm border-b border-[rgba(255,255,255,0.1)]'
                  />
                </div>

                {/* Section Title */}
                <div className='px-4 py-2 border-b border-[rgba(255,255,255,0.1)]'>
                  <span className='text-[#fef142] text-sm font-bold uppercase'>-- CHỌN LỆNH CƯỢC --</span>
                </div>

                {/* Command List */}
                <div className='max-h-60 overflow-y-auto'>
                  {filteredCommands.map((command) => (
                    <div
                      key={command.value}
                      onClick={() => handleSelectCommand(command)}
                      className={`px-4 py-2 hover:bg-[rgba(255,255,255,0.05)] cursor-pointer text-sm ${selectedCommand === command.label ? 'text-[#fef142] bg-[rgba(254,88,8,0.1)]' : 'text-white'
                        }`}
                    >
                      {command.label}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          <input
            style={{
              borderImage: 'linear-gradient(to right, #fe5b09, #fef9a6) 1'
            }}
            className='bg-[#2b2b31] border-[#fe5b09] border  text-white px-3 h-10'
            type='text'
            placeholder='SỐ TIỀN CƯỢC'
            value={betAmount}
            onChange={(e) => setBetAmount(e.target.value)}
          />
          <button
            onClick={handlePlaceBet}
            className='h-10 bg-gradient-to-r from-[#fe5b09] to-[#fef9a6] rounded-lg text-sm text-white font-semibold'
          >
            ĐẶT CƯỢC
          </button>
        </div>

        <div className='p-5 text-white text-xs'>
          <p className='text-center italic mb-3'>
            XEM QUY ĐỊNH LUẬT CHƠI{' '}
            <Link to={'/'} className='text-[#00F0CC] hover:text-yellow-300 transition-all duration-300'>
              TẠI ĐÂY
            </Link>
            .
          </p>
          <p className='text-center italic'>
            KẾT QUẢ TÍNH BẰNG TỔNG CỦA <span className='text-yellow-300'>3 VIÊN XÚC XẮC</span>, CAM KẾT XANH CHÍN - UY
            TÍN - MINH BẠCH
          </p>
        </div>
      </div>
      <div className='border-[rgba(255,255,255,0.05)] border  rounded-md mt-5 bg-[#28282d]'>
        <div className='flex items-center justify-center px-5 gap-3 border-b border-[rgba(255,255,255,0.05)] '>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='16'
            height='16'
            fill='currentColor'
            className='w-[18px] text-[#fe5808]'
            viewBox='0 0 16 16'
          >
            <path d='M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71V3.5z'></path>
            <path d='M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16zm7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0z'></path>
          </svg>
          <h3 className=' dashbox__title text-lg py-5  '>LỊCH SỬ CHƠI GẦN ĐÂY</h3>
        </div>
        <div className='pb-3 overflow-x-auto'>
          <table className='w-full text-sm text-white text-center min-w-[600px]'>
            <thead className='border-b border-[rgba(255,255,255,0.05)] te'>
              <tr>
                <th className='py-3 text-center px-4'>ĐÃ CHỌN</th>
                <th className='py-3 text-center px-4'>MÃ GIAO DỊCH</th>
                <th className='py-3 text-center px-4'>SỐ TIỀN</th>
                <th className='py-3 text-center px-4'>KẾT QUẢ</th>
                <th className='py-3 text-center px-4'>TRẢ THƯỞNG</th>
                <th className='py-3 text-center px-4'>THỜI GIAN</th>
              </tr>
            </thead>
            <tbody>
              {bettingHistory.map((item, index) => (
                <tr key={index} className='border-b border-[rgba(255,255,255,0.05)]'>
                  <td className='py-3 px-4'>
                    <span className='inline-flex items-center justify-center w-6 h-6 rounded bg-[#8B4513] text-white text-xs font-semibold'>
                      {item.selected}
                    </span>
                  </td>
                  <td className='py-3 px-4'>{item.transactionCode}</td>
                  <td className='py-3 px-4'>{formatCurrency(item.amount)}</td>
                  <td className='py-3 px-4'>
                    <span
                      className={`inline-block px-2 py-1 rounded text-xs font-semibold ${item.result === 'WIN' ? 'bg-[#5bceae99] text-white' : 'bg-[#d9534f99] text-white'
                        }`}
                    >
                      {item.result}
                    </span>
                  </td>
                  <td className='py-3 px-4'>{item.payout > 0 ? formatCurrency(item.payout) : '0'}</td>
                  <td className='py-3 px-4'>{item.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className='grid lg:grid-cols-2 gap-2 lg:gap-5'>
        <div className='border-[rgba(255,255,255,0.05)] border  rounded-md mt-5 bg-[#28282d]'>
          <div className='flex items-center px-5 gap-3 border-b border-[rgba(255,255,255,0.05)] '>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              width={16}
              height={16}
              fill='currentColor'
              className='w-[18px] text-[#fe5808]'
              viewBox='0 0 16 16'
            >
              <path d='m8 0 1.669.864 1.858.282.842 1.68 1.337 1.32L13.4 6l.306 1.854-1.337 1.32-.842 1.68-1.858.282L8 12l-1.669-.864-1.858-.282-.842-1.68-1.337-1.32L2.6 6l-.306-1.854 1.337-1.32.842-1.68L6.331.864 8 0z' />
              <path d='M4 11.794V16l4-1 4 1v-4.206l-2.018.306L8 13.126 6.018 12.1 4 11.794z' />
            </svg>
            <h3 className=' dashbox__title text-lg py-5  '>ĐẠI GIA TUẦN </h3>
          </div>
          <div className='text-white text-sm text-center'>
            <div className='p-5 grid grid-cols-4 gap-2 tẽ border-b-[6px] border-[#2b2b31]'>
              <div> HẠNG</div>
              <div> TÀI KHOẢN</div>
              <div> TỔNG CƯỢC</div>
              <div> PHẦN THƯỞNG</div>
            </div>
            <div className='p-5 grid grid-cols-4 gap-2 tẽ border-b-[6px] border-[#2b2b31]'>
              <div> NO1</div>
              <div> kha3****</div>
              <div> 37,462,500</div>
              <div> 2,000,000</div>
            </div>
            <div className='p-5 grid grid-cols-4 gap-2 tẽ border-b-[6px] border-[#2b2b31]'>
              <div> NO1</div>
              <div> kha3****</div>
              <div> 37,462,500</div>
              <div> 2,000,000</div>
            </div>
            <div className='p-5 grid grid-cols-4 gap-2 tẽ border-b-[6px] border-[#2b2b31]'>
              <div> NO1</div>
              <div> kha3****</div>
              <div> 37,462,500</div>
              <div> 2,000,000</div>
            </div>
            <div className='p-5 grid grid-cols-4 gap-2 tẽ border-b-[6px] border-[#2b2b31]'>
              <div> NO1</div>
              <div> kha3****</div>
              <div> 37,462,500</div>
              <div> 2,000,000</div>
            </div>
          </div>
          <div className='p-5 text-white'>- TOP 5 NGƯỜI CHƠI CÓ TỔNG CƯỢC CAO NHẤT TRONG TUẦN.</div>
        </div>
        <div className='border-[rgba(255,255,255,0.05)] border  rounded-md mt-5 bg-[#28282d] h-max'>
          <div className='flex items-center px-5 gap-3 border-b border-[rgba(255,255,255,0.05)] '>
            <svg
              className='w-[18px] text-[#fe5808]'
              xmlns='http://www.w3.org/2000/svg'
              width={16}
              height={16}
              fill='currentColor'
              viewBox='0 0 16 16'
            >
              <path d='M13 2.5a1.5 1.5 0 0 1 3 0v11a1.5 1.5 0 0 1-3 0v-.214c-2.162-1.241-4.49-1.843-6.912-2.083l.405 2.712A1 1 0 0 1 5.51 15.1h-.548a1 1 0 0 1-.916-.599l-1.85-3.49a68.14 68.14 0 0 0-.202-.003A2.014 2.014 0 0 1 0 9V7a2.02 2.02 0 0 1 1.992-2.013 74.663 74.663 0 0 0 2.483-.075c3.043-.154 6.148-.849 8.525-2.199V2.5zm1 0v11a.5.5 0 0 0 1 0v-11a.5.5 0 0 0-1 0zm-1 1.35c-2.344 1.205-5.209 1.842-8 2.033v4.233c.18.01.359.022.537.036 2.568.189 5.093.744 7.463 1.993V3.85zm-9 6.215v-4.13a95.09 95.09 0 0 1-1.992.052A1.02 1.02 0 0 0 1 7v2c0 .55.448 1.002 1.006 1.009A60.49 60.49 0 0 1 4 10.065zm-.657.975 1.609 3.037.01.024h.548l-.002-.014-.443-2.966a68.019 68.019 0 0 0-1.722-.082z' />
            </svg>
            <h3 className=' dashbox__title text-lg py-5  '>SỰ KIỆN ĐANG DIỄN RA </h3>
          </div>
          <div className='p-5 text-white text-sm'>
            <p className='mb-4 '>
              [TB] <span className='dashbox__title'>LIÊN KẾT CHÍNH THỨC</span>{' '}
              <Link to={'/'} className='text-[#00F0CC]'>
                GAME.BANKAO.XYZ
              </Link>
              , HÃY CẢNH GIÁC CÁC WEBSITE GIẢ MẠO.
            </p>
            <p className='mb-4 '>
              [TB] <span className='dashbox__title'>BẠN CẦN LOAD</span> LẠI WEB ĐỂ CẬP NHẬT PHIÊN CƯỢC MỚI NHẤT. NẾU
              KHÔNG HT SẼ KHÔNG TÍNH LỆNH CƯỢC CỦA BẠN
            </p>
            <p className='mb-4 '>
              [CẢNH BÁO] KHÔNG SỬ DỤNG{' '}
              <Link to={'/'} className='text-[#00F0CC]'>
                VÍ ĐIỆN TỬ
              </Link>
              ĐỂ NẠP TIỀN, KHÔNG HỖ TRỢ HOÀN TRẢ NẾU ĐÃ NẠP.
            </p>
            <p className='mb-4 '>
              [EVENT] NHẬN TỚI 1 TRIỆU MỖI NGÀY BẰNG
              <Link to={'/'} className='text-[#00F0CC]'>
                NHIỆM VỤ NGÀY
              </Link>
              .
            </p>
            <p className='mb-4 '>[CẢNH BÁO] CHỈ CHUYỂN KHOẢN VÀO SỐ TÀI KHOẢN TRÊN WEB.</p>
          </div>
        </div>
      </div>
      <div className='border-[rgba(255,255,255,0.05)] border  rounded-md mt-5 bg-[#28282d]'>
        <div className='flex items-center px-5 gap-3 border-b border-[rgba(255,255,255,0.05)] '>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='16'
            height='16'
            fill='currentColor'
            className='w-[18px] text-[#fe5808]'
            viewBox='0 0 16 16'
          >
            <path d='M7.068.727c.243-.97 1.62-.97 1.864 0l.071.286a.96.96 0 0 0 1.622.434l.205-.211c.695-.719 1.888-.03 1.613.931l-.08.284a.96.96 0 0 0 1.187 1.187l.283-.081c.96-.275 1.65.918.931 1.613l-.211.205a.96.96 0 0 0 .434 1.622l.286.071c.97.243.97 1.62 0 1.864l-.286.071a.96.96 0 0 0-.434 1.622l.211.205c.719.695.03 1.888-.931 1.613l-.284-.08a.96.96 0 0 0-1.187 1.187l.081.283c.275.96-.918 1.65-1.613.931l-.205-.211a.96.96 0 0 0-1.622.434l-.071.286c-.243.97-1.62.97-1.864 0l-.071-.286a.96.96 0 0 0-1.622-.434l-.205.211c-.695.719-1.888.03-1.613-.931l.08-.284a.96.96 0 0 0-1.186-1.187l-.284.081c-.96.275-1.65-.918-.931-1.613l.211-.205a.96.96 0 0 0-.434-1.622l-.286-.071c-.97-.243-.97-1.62 0-1.864l.286-.071a.96.96 0 0 0 .434-1.622l-.211-.205c-.719-.695-.03-1.888.931-1.613l.284.08a.96.96 0 0 0 1.187-1.186l-.081-.284c-.275-.96.918-1.65 1.613-.931l.205.211a.96.96 0 0 0 1.622-.434l.071-.286zM12.973 8.5H8.25l-2.834 3.779A4.998 4.998 0 0 0 12.973 8.5zm0-1a4.998 4.998 0 0 0-7.557-3.779l2.834 3.78h4.723zM5.048 3.967c-.03.021-.058.043-.087.065l.087-.065zm-.431.355A4.984 4.984 0 0 0 3.002 8c0 1.455.622 2.765 1.615 3.678L7.375 8 4.617 4.322zm.344 7.646.087.065-.087-.065z'></path>
          </svg>
          <h3 className=' dashbox__title text-lg py-5  '>TÀI XỈU LÀ GÌ? </h3>
        </div>
        <div className='text-white p-5'>
          <p className=''>
            Tài Xỉu (hay còn gọi là Sicbo) là một trò chơi may rủi phổ biến, sử dụng 3 viên xúc xắc để xác định kết quả.
            Đây là hình thức giải trí thường xuất hiện trong các dịp lễ tết, tụ tập bạn bè hoặc tại các sòng chơi dân
            gian. Hiện nay, Tài Xỉu đã được phát triển thành phiên bản trực tuyến với tính minh bạch và tốc độ xử lý
            nhanh chóng.
          </p>
          <p className=''>
            Luật chơi của Tài Xỉu vô cùng đơn giản: người chơi chỉ cần đặt cược vào Tài (tổng 3 xúc xắc từ 11–18) hoặc
            Xỉu (tổng từ 3–10). Ngoài ra còn nhiều hình thức cược khác như cược bộ ba, bộ đôi, cược tổng, cược số cụ
            thể,… tùy theo hệ thống hỗ trợ.
          </p>
          <p className=''>
            Trên nền tảng của chúng tôi, kết quả Tài Xỉu được quay và hiển thị theo từng phiên, hoàn toàn tự động. Mỗi
            phiên đều được xác định rõ ràng bằng mã phiên, đảm bảo tính công khai – minh bạch – không thể can thiệp.
          </p>
          <p className=''>Ưu điểm vượt trội của Tài Xỉu tại hệ thống:</p>
          <p className=''> - Minh bạch 100%, kết quả công khai theo từng phiên.</p>
          <p className=''> - Chơi mọi lúc mọi nơi chỉ cần Internet.</p>
          <p className=''> - Tốc độ xử lý nhanh, đặt cược và nhận kết quả trong vòng vài giây.</p>
          <p className=''> - Giao diện đẹp mắt, dễ sử dụng kể cả với người mới.</p>
          <p className=''>
            <b>Lưu ý quan trọng:</b> Do mức độ phổ biến cao, hiện xuất hiện nhiều website lừa đảo giả mạo. Vui lòng chỉ
            chơi tại hệ thống chính thức của chúng tôi để đảm bảo uy tín và an toàn tuyệt đối.
          </p>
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
                <div className='text-white text-center'>{modalMessage}</div>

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

export default Home
