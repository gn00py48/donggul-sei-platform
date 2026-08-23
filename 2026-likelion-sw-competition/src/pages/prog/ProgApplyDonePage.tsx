import { Link, useLocation } from 'react-router-dom';
import styled from '@emotion/styled';
import Button from '@/components/common/Button';
import PageLayout from '@/components/layout/PageLayout';
import { PATH } from '@/routes/paths';

/** Figma의 연회색 완료 패널 */
const Panel = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x4};
  max-width: 45rem;
  margin: ${({ theme }) => theme.spacing.x10} auto;
  padding: ${({ theme }) => theme.spacing.x16} ${({ theme }) => theme.spacing.x10};
  background-color: ${({ theme }) => theme.colors.background};
  border-radius: ${({ theme }) => theme.radius.xxl};
  text-align: center;
`;

const Mark = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 4.5rem;
  height: 4.5rem;
  border-radius: 50%;
  background-color: ${({ theme }) => theme.colors.primaryBg};
  color: ${({ theme }) => theme.colors.primary};
  font-size: 2rem;
`;

const Title = styled.h2`
  ${({ theme }) => theme.typography.heading04};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const ApplyNo = styled.p`
  ${({ theme }) => theme.typography.heading07};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Desc = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const Actions = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.x3};
  margin-top: ${({ theme }) => theme.spacing.x4};
`;

/** PROG_005-02 · 수행길 > 배움신청 완료 */
const ProgApplyDonePage = () => {
  const { state } = useLocation();
  const applyNo = (state as { applyNo?: string } | null)?.applyNo;

  return (
    <PageLayout title="배움신청" description="참여를 원하는 프로그램을 선택하고 신청서를 제출하세요.">
      <Panel>
        <Mark aria-hidden>✓</Mark>
        <Title>배움신청이 완료되었습니다.</Title>
        {applyNo && <ApplyNo>접수번호 {applyNo}</ApplyNo>}
        <Desc>승인 결과는 마이보리수 &gt; 신청 내역에서 확인할 수 있습니다.</Desc>
        <Actions>
          <Button as={Link} to={PATH.MYPG.APPLY} size="large">
            신청 내역 보기
          </Button>
          <Button as={Link} to={PATH.PROG.LEARN} size="large">
            배움마당으로
          </Button>
        </Actions>
      </Panel>
    </PageLayout>
  );
};

export default ProgApplyDonePage;
