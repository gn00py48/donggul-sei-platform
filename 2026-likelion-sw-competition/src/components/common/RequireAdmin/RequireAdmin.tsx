import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import styled from '@emotion/styled';
import Button from '@/components/common/Button';
import { PATH } from '@/routes/paths';
import { useAuthStore } from '@/stores/useAuthStore';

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

/** 운영관리 영역 접근 제어. 관리자 권한이 없으면 본문을 안내로 대체한다 */
const RequireAdmin = ({ children }: { children: ReactNode }) => {
  const user = useAuthStore((state) => state.user);

  if (user?.role === 'admin') return <>{children}</>;

  return (
    <Wrapper>
      <Title>관리자 권한이 필요한 페이지입니다</Title>
      <Desc>
        {user ? '현재 계정에는 운영관리 접근 권한이 없습니다.' : '관리자 계정으로 로그인해 주세요.'}
      </Desc>
      <Button as={Link} to={user ? PATH.HOME : PATH.AUTH.LOGIN} size="large">
        {user ? '홈으로' : '로그인하기'}
      </Button>
    </Wrapper>
  );
};

export default RequireAdmin;
