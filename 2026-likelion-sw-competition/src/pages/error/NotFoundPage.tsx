import { Link } from 'react-router-dom';
import styled from '@emotion/styled';
import Button from '@/components/common/Button';
import { PATH } from '@/routes/paths';

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.x4};
  min-height: 60vh;
  padding: ${({ theme }) => theme.spacing.x24} ${({ theme }) => theme.spacing.x6};
  text-align: center;
`;

const Code = styled.p`
  ${({ theme }) => theme.typography.heading01};
  color: ${({ theme }) => theme.colors.primary};
`;

const Title = styled.h1`
  ${({ theme }) => theme.typography.heading04};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Desc = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const NotFoundPage = () => (
  <Wrapper>
    <Code>404</Code>
    <Title>페이지를 찾을 수 없습니다</Title>
    <Desc>주소가 변경되었거나 삭제된 페이지입니다.</Desc>
    <Button as={Link} to={PATH.HOME} size="large" style={{ marginTop: '1rem' }}>
      홈으로 이동
    </Button>
  </Wrapper>
);

export default NotFoundPage;
