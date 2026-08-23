import { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import styled from '@emotion/styled';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import Loading from '@/components/common/Loading';
import Toaster from '@/components/common/Toast';

const Main = styled.main`
  min-height: 60vh;
`;

/** 라우트가 바뀔 때마다 최상단으로 스크롤 */
const useScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);
};

const RootLayout = () => {
  useScrollToTop();

  return (
    <>
      <a className="skip-to-content" href="#content">
        본문 바로가기
      </a>
      <Header />
      <Main id="content">
        <Suspense fallback={<Loading />}>
          <Outlet />
        </Suspense>
      </Main>
      <Footer />
      <Toaster />
    </>
  );
};

export default RootLayout;
