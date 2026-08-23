import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled from '@emotion/styled';
import Button from '@/components/common/Button';
import { PATH } from '@/routes/paths';
import { useIsLoggedIn } from '@/stores/useAuthStore';

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x4};
  padding: ${({ theme }) => theme.spacing.x24} 0;
  text-align: center;
`;

const Title = styled.p`
  ${({ theme }) => theme.typography.heading06};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Desc = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

/**
 * 로그인이 필요한 영역을 감싼다.
 * 화면 전체를 리다이렉트하지 않고 본문만 안내로 대체해, 어떤 메뉴인지 알 수 있게 남긴다.
 */
const RequireAuth = ({ children }: { children: ReactNode }) => {
  const isLoggedIn = useIsLoggedIn();
  const { pathname } = useLocation();

  if (isLoggedIn) return <>{children}</>;

  return (
    <Wrapper>
      <Title>로그인이 필요한 서비스입니다</Title>
      <Desc>로그인 후 신청 내역과 활동 기록을 확인할 수 있습니다.</Desc>
      <Button
        as={Link}
        to={`${PATH.AUTH.LOGIN}?redirect=${encodeURIComponent(pathname)}`}
        size="large"
      >
        로그인하기
      </Button>
    </Wrapper>
  );
};

export default RequireAuth;
