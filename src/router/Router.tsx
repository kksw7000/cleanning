import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation, useNavigationType } from 'react-router-dom';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Skeleton from '@/components/Skeleton';
import ChunkErrorBoundary from '@/components/ChunkErrorBoundary';

// 화면 코드는 해당 URL을 방문할 때 불러 초기 진입에 필요한 JavaScript 양을 줄입니다.
const Home = lazy(() => import('@/pages/Home'));
const Appliance = lazy(() => import('@/pages/services/Appliance'));
const CategoryPage = lazy(() => import('@/pages/services/CategoryPage'));
const Commercial = lazy(() => import('@/pages/services/Commercial'));
const Construction = lazy(() => import('@/pages/services/Construction'));
const EstateCleaning = lazy(() => import('@/pages/services/EstateCleaning'));
const Mattress = lazy(() => import('@/pages/services/Mattress'));
const MoveIn = lazy(() => import('@/pages/services/MoveIn'));
const RegularCleaning = lazy(() => import('@/pages/services/RegularCleaning'));
const ServiceDetail = lazy(() => import('@/pages/services/ServiceDetail'));
const Services = lazy(() => import('@/pages/services/Services'));
const Fabric = lazy(() => import('@/pages/services/Fabric'));
const WaxCoating = lazy(() => import('@/pages/services/WaxCoating'));

/** 공통 헤더와 푸터가 필요한 페이지에만 공개 레이아웃을 적용합니다. */
function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

/** 브라우저 뒤로 가기는 스크롤 위치를 유지하고 새 화면으로 이동할 때만 맨 위로 이동합니다. */
function ScrollToTop() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (navigationType === 'POP') return;
    window.scrollTo(0, 0);
  }, [pathname, navigationType]);

  return null;
}

/** 일치하는 주소가 없을 때 안내와 홈 이동 경로를 제공해 빈 화면을 방지합니다. */
function NotFound() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="text-3xl font-bold text-slate-900">페이지를 찾을 수 없습니다.</h1>
      <p className="mt-3 text-sm text-slate-500">주소가 올바른지 확인하거나 홈으로 이동해 주세요.</p>
      <Link to="/" className="mt-6 rounded bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#060F1E]">
        홈으로
      </Link>
    </div>
  );
}

/** URL을 화면 컴포넌트에 연결하고 앱 전체에 브라우저 라우팅을 제공합니다. */
export default function Router() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <ChunkErrorBoundary>
        <Suspense fallback={<div role="status" aria-label="화면을 불러오는 중입니다" className="flex min-h-[50vh] items-center justify-center"><Skeleton className="h-8 w-48" /></div>}>
        <Routes>
        <Route path="/login" element={<Navigate to="/" replace />} />
        <Route path="/signup" element={<Navigate to="/" replace />} />
        <Route path="/auth/naver/callback" element={<Navigate to="/" replace />} />
        <Route path="/admin/*" element={<Navigate to="/" replace />} />
        <Route path="/reservation" element={<Navigate to="/" replace />} />
        <Route path="/mypage" element={<Navigate to="/" replace />} />
        <Route path="/notifications" element={<Navigate to="/" replace />} />
        <Route path="/board/new" element={<Navigate to="/" replace />} />
        <Route path="/board" element={<Navigate to="/" replace />} />
        <Route path="/board/:id" element={<Navigate to="/" replace />} />

        <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
        <Route path="/company" element={<Navigate to="/" replace />} />
        <Route path="/services" element={<PublicLayout><Services /></PublicLayout>} />
        <Route path="/services/mattress" element={<PublicLayout><Mattress /></PublicLayout>} />
        <Route path="/services/fabric" element={<PublicLayout><Fabric /></PublicLayout>} />
        <Route path="/services/sofa_carpet" element={<Navigate to="/services/fabric" replace />} />
        <Route path="/services/move_in" element={<PublicLayout><MoveIn /></PublicLayout>} />
        <Route path="/services/appliance" element={<PublicLayout><Appliance /></PublicLayout>} />
        <Route path="/services/construction" element={<PublicLayout><Construction /></PublicLayout>} />
        <Route path="/services/commercial" element={<PublicLayout><Commercial /></PublicLayout>} />
        <Route path="/services/wax_coating" element={<PublicLayout><WaxCoating /></PublicLayout>} />
        <Route path="/services/regular_cleaning" element={<PublicLayout><RegularCleaning /></PublicLayout>} />
        <Route path="/services/estate_cleaning" element={<PublicLayout><EstateCleaning /></PublicLayout>} />
        <Route path="/services/:category" element={<PublicLayout><CategoryPage /></PublicLayout>} />
        <Route path="/services/detail/:id" element={<PublicLayout><ServiceDetail /></PublicLayout>} />
        <Route path="/portfolio" element={<Navigate to="/" replace />} />
        <Route path="*" element={<PublicLayout><NotFound /></PublicLayout>} />
        </Routes>
        </Suspense>
      </ChunkErrorBoundary>
    </BrowserRouter>
  );
}
