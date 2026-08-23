/** APLY_003-02 · 인연신청 > 신청 내역 상세 */
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import styled from '@emotion/styled';
import Badge, { type BadgeTone } from '@/components/common/Badge';
import Button from '@/components/common/Button';
import EmptyState from '@/components/common/EmptyState';
import RequireAuth from '@/components/common/RequireAuth';
import PageLayout from '@/components/layout/PageLayout';
import { APPLY_HISTORY, type ApplyStatus } from '@/mocks/fixtures/mypage';
import { PATH, toPath } from '@/routes/paths';
import { useDemoStore } from '@/stores/useDemoStore';
import { transientProps } from '@/styles/transientProps';
import { downloadMockFile } from '@/utils/prototype';

const TONE: Record<ApplyStatus, BadgeTone> = {
  접수: 'neutral',
  승인대기: 'warning',
  승인: 'success',
  반려: 'neutral',
};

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

/** 첨부 신청서 행 */
const Attachment = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.x4};
  padding: ${({ theme }) => theme.spacing.x5} ${({ theme }) => theme.spacing.x6};
  background-color: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
`;

const AttachmentName = styled.p`
  ${({ theme }) => theme.typography.body01Semibold};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const AttachmentActions = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.x2};
`;

/** 「바로보기」로 화면 안에서 펼치는 첨부 미리보기 */
const Preview = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x3};
  margin-top: ${({ theme }) => theme.spacing.x3};
  padding: ${({ theme }) => theme.spacing.x6};
  background-color: ${({ theme }) => theme.colors.background};
  border: 1px dashed ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
`;

const PreviewLabel = styled.p`
  ${({ theme }) => theme.typography.body03Semibold};
  color: ${({ theme }) => theme.colors.textTertiary};
`;

const PreviewText = styled.p`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
  white-space: pre-line;
`;

/** 이전 글 / 다음 글 내비게이션 */
const Sibling = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin-top: ${({ theme }) => theme.spacing.x8};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
  overflow: hidden;
`;

const SiblingLink = styled(Link, transientProps)<{ $next?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x1};
  padding: ${({ theme }) => theme.spacing.x5} ${({ theme }) => theme.spacing.x6};
  text-align: ${({ $next }) => ($next ? 'right' : 'left')};

  &:hover {
    background-color: ${({ theme }) => theme.colors.primarySurface};
  }

  span {
    ${({ theme }) => theme.typography.body03Semibold};
    color: ${({ theme }) => theme.colors.textTertiary};
  }

  strong {
    ${({ theme }) => theme.typography.body02Semibold};
    color: ${({ theme }) => theme.colors.textPrimary};
  }
`;

const SiblingEmpty = styled.div`
  padding: ${({ theme }) => theme.spacing.x5} ${({ theme }) => theme.spacing.x6};
`;

const Footer = styled.div`
  display: flex;
  justify-content: center;
  margin-top: ${({ theme }) => theme.spacing.x10};
`;

/** 데모 저장소 항목과 목업을 한 목록으로 합친 행 */
interface HistoryRow {
  id: number;
  type: string;
  title: string;
  appliedAt: string;
  status: ApplyStatus;
  body: string;
  attachment?: string;
}

const ApplyHistoryDetailPage = () => {
  const { applyId = '' } = useParams();
  const applications = useDemoStore((state) => state.applications);
  /** 첨부 「바로보기」 인라인 미리보기 토글 */
  const [previewOpen, setPreviewOpen] = useState(false);

  /** 목록 화면과 같은 순서 — 데모 저장소 항목이 앞에 온다 */
  const rows: HistoryRow[] = [
    ...applications.map((entry) => ({ ...entry, body: entry.body ?? '' })),
    ...APPLY_HISTORY,
  ];
  const index = rows.findIndex((item) => String(item.id) === applyId);
  const item = index >= 0 ? rows[index] : undefined;
  const prev = index > 0 ? rows[index - 1] : undefined;
  const next = index >= 0 ? rows[index + 1] : undefined;

  return (
    <PageLayout
      title="신청 내역"
      description="내가 신청한 프로그램의 접수·승인 상태를 확인할 수 있습니다."
      showTabBar={false}
      backTo={PATH.APLY.HISTORY}
    >
      <RequireAuth>
        {!item ? (
          <EmptyState message="신청 내역을 찾을 수 없습니다" hint="목록에서 다시 선택해 주세요." />
        ) : (
          <>
            <Header>
              <BadgeRow>
                <Badge tone="neutral">{item.type}</Badge>
                <Badge tone={TONE[item.status]}>{item.status}</Badge>
              </BadgeRow>
              <Title>{item.title}</Title>
              <Meta>
                <span>신청일 {item.appliedAt}</span>
              </Meta>
            </Header>

            <Body>{item.body}</Body>

            {item.attachment && (
              <Attachment>
                <AttachmentName>{item.attachment}</AttachmentName>
                <AttachmentActions>
                  <Button
                    type="button"
                    variant="outline"
                    size="small"
                    onClick={() => downloadMockFile(`${item.attachment ?? '신청서'}.pdf`)}
                  >
                    다운로드
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="small"
                    onClick={() => setPreviewOpen((open) => !open)}
                  >
                    {previewOpen ? '접기' : '바로보기'}
                  </Button>
                </AttachmentActions>
              </Attachment>
            )}

            {item.attachment && previewOpen && (
              <Preview>
                <PreviewLabel>첨부 미리보기 — {item.attachment}</PreviewLabel>
                <PreviewText>
                  {`신청 항목: ${item.title}\n신청 구분: ${item.type}\n신청일: ${item.appliedAt}\n처리 상태: ${item.status}\n\n실제 서비스에서는 제출한 신청서 원본(PDF)이 이 자리에 표시됩니다.`}
                </PreviewText>
              </Preview>
            )}

            {(prev || next) && (
              <Sibling>
                {prev ? (
                  <SiblingLink to={toPath(PATH.APLY.HISTORY_DETAIL, { applyId: prev.id })}>
                    <span>이전 글</span>
                    <strong>{prev.title}</strong>
                  </SiblingLink>
                ) : (
                  <SiblingEmpty aria-hidden />
                )}
                {next ? (
                  <SiblingLink $next to={toPath(PATH.APLY.HISTORY_DETAIL, { applyId: next.id })}>
                    <span>다음 글</span>
                    <strong>{next.title}</strong>
                  </SiblingLink>
                ) : (
                  <SiblingEmpty aria-hidden />
                )}
              </Sibling>
            )}
          </>
        )}

        <Footer>
          <Button as={Link} to={PATH.APLY.HISTORY} variant="outline" size="large">
            목록
          </Button>
        </Footer>
      </RequireAuth>
    </PageLayout>
  );
};

export default ApplyHistoryDetailPage;
