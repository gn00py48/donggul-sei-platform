import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import styled from '@emotion/styled';
import Badge from '@/components/common/Badge';
import Button from '@/components/common/Button';
import EmptyState from '@/components/common/EmptyState';
import RequireAdmin from '@/components/common/RequireAdmin';
import * as F from '@/components/common/Form/Form.styled';
import PageLayout from '@/components/layout/PageLayout';
import { ADMIN_BANNER, INQUIRY_TABS, type InquiryStatusKey } from '@/constants/admin';
import { PATH, toPath } from '@/routes/paths';
import { useToast } from '@/stores/useToastStore';
import AdminSectionNav from './AdminSectionNav';
import * as S from './Admin.styled';

interface AdminInquiry {
  id: number;
  org: string;
  author: string;
  question: string;
  askedAt: string;
  answer?: string;
  answeredAt?: string;
}

/** ADMN_003 · 문의 답변 대기 / 완료 / 수정 */
const INITIAL: AdminInquiry[] = [
  {
    id: 1,
    org: '멋쟁이사자처럼',
    author: '신유민',
    question: '동아리 활동 사진을 갤러리에 올리려면 어떤 절차를 거쳐야 하나요?',
    askedAt: '2026.05.18 오전 11:00',
  },
  {
    id: 2,
    org: 'HI-SW 봉사단',
    author: '이수현',
    question: '지역 아동센터 교육봉사 일정 조율은 어디로 문의드리면 될까요?',
    askedAt: '2026.05.17 오후 2:10',
  },
  {
    id: 3,
    org: '팜시스템',
    author: '최민서',
    question: '산출물 등록 시 첨부 가능한 파일 용량 제한이 있나요?',
    askedAt: '2026.05.11 오전 9:30',
    answer: '파일당 20MB까지 등록할 수 있으며, 초과 시 링크 첨부를 이용해 주세요.',
    answeredAt: '2026.05.11 오후 4:12',
  },
];

const AnswerBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x2};
  width: 100%;
  margin-top: ${({ theme }) => theme.spacing.x4};
  padding: ${({ theme }) => theme.spacing.x5};
  background-color: ${({ theme }) => theme.colors.primarySurface};
  border-radius: ${({ theme }) => theme.radius.lg};
`;

const AnswerLabel = styled.p`
  ${({ theme }) => theme.typography.body02Semibold};
  color: ${({ theme }) => theme.colors.primaryDark};
`;

const AnswerText = styled.p`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
  white-space: pre-line;
`;

const Editor = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x3};
  width: 100%;
  margin-top: ${({ theme }) => theme.spacing.x4};
`;

const isInquiryStatus = (value: string): value is InquiryStatusKey =>
  INQUIRY_TABS.some((tab) => tab.key === value);

/** 답변 시각은 시연 중 '지금'으로 찍힌다 (목업 데이터와 같은 표기) */
const nowStamp = () => {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, '0');
  const hour = d.getHours();
  const meridiem = hour < 12 ? '오전' : '오후';
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())} ${meridiem} ${h12}:${p(d.getMinutes())}`;
};

const AdminInquiryPage = () => {
  const { status = 'wait' } = useParams();
  const activeStatus: InquiryStatusKey = isInquiryStatus(status) ? status : 'wait';
  const activeIndex = INQUIRY_TABS.findIndex((tab) => tab.key === activeStatus);

  const toast = useToast();
  const [items, setItems] = useState(INITIAL);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [draft, setDraft] = useState('');

  const visible = useMemo(
    () => items.filter((item) => (activeStatus === 'wait' ? !item.answer : Boolean(item.answer))),
    [items, activeStatus],
  );

  const startEdit = (item: AdminInquiry) => {
    setEditingId(item.id);
    setDraft(item.answer ?? '');
  };

  const submit = (item: AdminInquiry) => {
    const isEditing = Boolean(item.answer);
    setItems((prev) =>
      prev.map((row) =>
        row.id === item.id ? { ...row, answer: draft.trim(), answeredAt: nowStamp() } : row,
      ),
    );
    setEditingId(null);
    setDraft('');
    toast(
      isEditing
        ? '문의 답변 수정이 완료되었습니다'
        : '문의 답변을 등록했습니다. 답변 완료 탭에서 확인할 수 있습니다',
      'success',
    );
  };

  return (
    <PageLayout
      title={ADMIN_BANNER.title}
      description={ADMIN_BANNER.description}
      tabs={INQUIRY_TABS.map((tab) => ({
        label: tab.label,
        path: toPath(PATH.ADMN.INQUIRY_TAB, { status: tab.key }),
      }))}
      activeTabIndex={activeIndex}
    >
      <RequireAdmin>
        <AdminSectionNav />

        <S.Toolbar>
          <S.Total>총 {visible.length}건</S.Total>
        </S.Toolbar>

        {visible.length === 0 ? (
          <EmptyState
            message={
              activeStatus === 'wait'
                ? '답변 대기 중인 문의가 없습니다'
                : '답변 완료된 문의가 없습니다'
            }
          />
        ) : (
          <S.CardList>
            {visible.map((item) => (
              <li key={item.id}>
                <S.Card style={{ flexDirection: 'column', alignItems: 'stretch' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <Badge tone={item.answer ? 'success' : 'warning'}>
                      {item.answer ? '답변 완료' : '답변 대기'}
                    </Badge>
                    <S.CardBody>
                      <S.CardTitle>{item.question}</S.CardTitle>
                      <S.CardMeta>
                        <span>{item.org}</span>
                        <span>{item.author}</span>
                        <span>{item.askedAt}</span>
                      </S.CardMeta>
                    </S.CardBody>
                    <S.CardActions>
                      {editingId !== item.id && (
                        <Button
                          size="small"
                          variant={item.answer ? 'outline' : 'primary'}
                          onClick={() => startEdit(item)}
                        >
                          {item.answer ? '답변 수정' : '답변하기'}
                        </Button>
                      )}
                    </S.CardActions>
                  </div>

                  {editingId === item.id ? (
                    <Editor>
                      <F.Textarea
                        aria-label="답변 내용"
                        placeholder="답변을 작성해주세요"
                        value={draft}
                        style={{ minHeight: '9rem' }}
                        onChange={(event) => setDraft(event.target.value)}
                      />
                      <S.CardActions>
                        <Button size="medium" disabled={!draft.trim()} onClick={() => submit(item)}>
                          {item.answer ? '수정하기' : '등록'}
                        </Button>
                        <Button
                          size="medium"
                          variant="outline"
                          onClick={() => {
                            setEditingId(null);
                            setDraft('');
                          }}
                        >
                          취소
                        </Button>
                      </S.CardActions>
                    </Editor>
                  ) : (
                    item.answer && (
                      <AnswerBox>
                        <AnswerLabel>운영팀 답변 · {item.answeredAt}</AnswerLabel>
                        <AnswerText>{item.answer}</AnswerText>
                      </AnswerBox>
                    )
                  )}
                </S.Card>
              </li>
            ))}
          </S.CardList>
        )}
      </RequireAdmin>
    </PageLayout>
  );
};

export default AdminInquiryPage;
