/** APLY_005-02 · 인연신청 > 문의 내역 상세 (답변대기 · 답변완료) */
import { Link, useParams } from 'react-router-dom';
import styled from '@emotion/styled';
import Badge from '@/components/common/Badge';
import Button from '@/components/common/Button';
import EmptyState from '@/components/common/EmptyState';
import RequireAuth from '@/components/common/RequireAuth';
import PageLayout from '@/components/layout/PageLayout';
import { INQUIRIES, type InquiryStatus } from '@/mocks/fixtures/mypage';
import { PATH } from '@/routes/paths';
import { useDemoStore } from '@/stores/useDemoStore';

const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x3};
  padding-bottom: ${({ theme }) => theme.spacing.x6};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
`;

const BadgeRow = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.x2};
`;

const Title = styled.h2`
  ${({ theme }) => theme.typography.heading04};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Meta = styled.div`
  ${({ theme }) => theme.typography.body02Regular};
  display: flex;
  gap: ${({ theme }) => theme.spacing.x4};
  color: ${({ theme }) => theme.colors.textTertiary};
`;

const Body = styled.div`
  ${({ theme }) => theme.typography.body01Regular};
  min-height: 10rem;
  padding: ${({ theme }) => theme.spacing.x8} 0;
  color: ${({ theme }) => theme.colors.textSecondary};
  white-space: pre-line;
`;

/** 운영팀 답변 박스 — Figma의 연한 파랑 답변 영역 */
const Answer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x3};
  padding: ${({ theme }) => theme.spacing.x8};
  background-color: ${({ theme }) => theme.colors.primarySurface};
  border-radius: ${({ theme }) => theme.radius.xl};
`;

const AnswerHead = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.x4};
`;

const AnswerLabel = styled.p`
  ${({ theme }) => theme.typography.body01Semibold};
  color: ${({ theme }) => theme.colors.primaryDark};
`;

const AnswerDate = styled.span`
  ${({ theme }) => theme.typography.body03Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
`;

const AnswerBody = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
  white-space: pre-line;
`;

const Waiting = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
`;

const Footer = styled.div`
  display: flex;
  justify-content: center;
  margin-top: ${({ theme }) => theme.spacing.x10};
`;

/** 데모 저장소 문의와 목업을 한 목록으로 합친 행 */
interface InquiryRow {
  id: number;
  category: string;
  title: string;
  date: string;
  status: InquiryStatus;
  views: number;
  body: string;
  answer?: string;
  answeredAt?: string;
}

const InquiryDetailPage = () => {
  const { inquiryId = '' } = useParams();
  const demoInquiries = useDemoStore((state) => state.inquiries);

  /** 데모 저장소 항목이 앞에 온다 — 새 문의는 조회수 0으로 표시 */
  const rows: InquiryRow[] = [
    ...demoInquiries.map((entry) => ({ ...entry, views: 0 })),
    ...INQUIRIES,
  ];
  const inquiry = rows.find((item) => String(item.id) === inquiryId);

  return (
    <PageLayout
      title="문의 내역"
      description="내가 남긴 문의와 답변을 확인할 수 있습니다."
      showTabBar={false}
      backTo={PATH.APLY.INQUIRY_HISTORY}
    >
      <RequireAuth>
        {!inquiry ? (
          <EmptyState message="문의 내역을 찾을 수 없습니다" hint="목록에서 다시 선택해 주세요." />
        ) : (
          <>
            <Header>
              <BadgeRow>
                <Badge tone="neutral">{inquiry.category}</Badge>
                <Badge tone={inquiry.status === '답변완료' ? 'success' : 'warning'}>
                  {inquiry.status}
                </Badge>
              </BadgeRow>
              <Title>{inquiry.title}</Title>
              <Meta>
                <span>등록일 {inquiry.date}</span>
                <span>조회 {inquiry.views}</span>
              </Meta>
            </Header>

            <Body>{inquiry.body}</Body>

            {inquiry.answer ? (
              <Answer>
                <AnswerHead>
                  <AnswerLabel>운영팀 답변</AnswerLabel>
                  {inquiry.answeredAt && <AnswerDate>{inquiry.answeredAt}</AnswerDate>}
                </AnswerHead>
                <AnswerBody>{inquiry.answer}</AnswerBody>
              </Answer>
            ) : (
              <Waiting>답변을 준비하고 있습니다. 등록하신 이메일로도 안내드립니다.</Waiting>
            )}
          </>
        )}

        <Footer>
          <Button as={Link} to={PATH.APLY.INQUIRY_HISTORY} variant="outline" size="large">
            목록
          </Button>
        </Footer>
      </RequireAuth>
    </PageLayout>
  );
};

export default InquiryDetailPage;
