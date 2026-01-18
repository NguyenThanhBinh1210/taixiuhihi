import { useRoutes } from 'react-router-dom'
import NotFound from '~/pages/NotFound'
import HomeLayout from '~/layouts/HomeLayout'
import Home from '~/pages/Home'
import Login from '~/pages/Login'
import Register from '~/pages/Register'
import NapTien from '~/pages/NapTien'
import DoiMatKhau from '~/pages/DoiMatKhau'
import CaiDatBank from '~/pages/CaiDatBank'
import RutTien from '~/pages/RutTien'
import GiftCode from '~/pages/GiftCode'
import NhiemVuNgay from '~/pages/NhiemVuNgay'
import ProtectedRoute from '~/components/ProtectedRoute'

const useRouteElements = () => {
  const routeElements = useRoutes([
    {
      path: '/',
      index: true,
      element: (
        <HomeLayout>
          <Home />
        </HomeLayout>
      )
    },
    {
      path: '/naptien',
      element: (
        <ProtectedRoute>
          <HomeLayout>
            <NapTien />
          </HomeLayout>
        </ProtectedRoute>
      )
    },
    {
      path: '/doimatkhau',
      element: (
        <ProtectedRoute>
          <HomeLayout>
            <DoiMatKhau />
          </HomeLayout>
        </ProtectedRoute>
      )
    },
    {
      path: '/caidatbank',
      element: (
        <ProtectedRoute>
          <HomeLayout>
            <CaiDatBank />
          </HomeLayout>
        </ProtectedRoute>
      )
    },
    {
      path: '/ruttien',
      element: (
        <ProtectedRoute>
          <HomeLayout>
            <RutTien />
          </HomeLayout>
        </ProtectedRoute>
      )
    },
    {
      path: '/giftcode',
      element: (
        <ProtectedRoute>
          <HomeLayout>
            <GiftCode />
          </HomeLayout>
        </ProtectedRoute>
      )
    },
    {
      path: '/nhiemvungay',
      element: (
        <ProtectedRoute>
          <HomeLayout>
            <NhiemVuNgay />
          </HomeLayout>
        </ProtectedRoute>
      )
    },
    {
      path: '/dangnhap',
      element: <Login />
    },
    {
      path: '/dangky',

      element: <Register />
    },

    {
      path: '*',
      element: <NotFound />
    }
  ])

  return routeElements
}
export default useRouteElements
