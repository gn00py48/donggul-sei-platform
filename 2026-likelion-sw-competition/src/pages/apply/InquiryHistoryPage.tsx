/** APLY_005-01 · 인연신청 > 문의 내역 (행 클릭 시 상세 화면으로 이동) */
import { Link } from 'react-router-dom';
import styled from '@emotion/styled';
import Badge from '@/components/common/Badge';
import EmptyState from '@/components/common/EmptyState';
import RequireAuth from '@/components/common/RequireAuth';
import PageLayout from '@/components/layout/PageLayout';
import { INQUIRIES } from '@/mocks/fixtures/mypage';
import { PATH, toPath } from '@/routes/paths';
import { useDemoStore } from '@/stores/useDemoStore';

const List = styled.ul`
  border-top: 2px solid ${({ theme }) => theme.colors.textPrimary};
`;

const Item = styled.li`
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
`;

/** 행 전체가 상세로 이동하는 링크다 */
const Row = styled(Link)`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x4};
  width: 100%;
  padding: ${({ theme }) => theme.spacing.x5} ${({ theme }) => theme.spacing.x4};

  &:hover {
    background-color: ${({ theme }) => theme.colors.primarySurface};
  }
`;

const Category = styled.span`
  ${({ theme }) => theme.typography.body03Semibold};
  flex-shrink: 0;
  width: 8rem;
  color: ${({ theme }) => theme.colors.primary};
`;

const Title = styled.span`
  ${({ theme }) => theme.typography.body01Semibold};
  flex: 1;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const DateText = styled.span`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
  white-space: nowrap;
`;

const InquiryHistoryPage = () => {
  const inquiries = useDemoStore((state) => state.inquiries);

  /** 시연 중 접수한 문의가 목업 앞(최신)에 온다 */
  const rows = [...inquiries, ...INQUIRIES];

  return (
    <PageLayout title="문의 내역" description="접수한 문의와 답변을 확인합니다.">
      <RequireAuth>
        {rows.length === 0 ? (
          <EmptyState message="문의 내역이 없습니다" hint="문의하기에서 질문을 남겨보세요." />
        ) : (
          <List>
            {rows.map((inquiry) => (
              <Item key={inquiry.id}>
                <Row to={toPath(PATH.APLY.INQUIRY_DETAIL, { inquiryId: inquiry.id })}>
                  <Category>{inquiry.category}</Category>
                  <Title>{inquiry.title}</Title>
                  <Badge tone={inquiry.status === '답변완료' ? 'success' : 'warning'}>
                    {inquiry.status}
                  </Badge>
                  <DateText>{inquiry.date}</DateText>
                </Row>
              </Item>
            ))}
          </List>
        )}
      </RequireAuth>
    </PageLayout>
  );
};

export default InquiryHistoryPage;
