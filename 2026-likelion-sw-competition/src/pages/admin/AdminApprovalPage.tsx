import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import Badge from '@/components/common/Badge';
import Button from '@/components/common/Button';
import EmptyState from '@/components/common/EmptyState';
import FilterChips, { type FilterOption } from '@/components/common/FilterChips';
import Modal from '@/components/common/Modal';
import RequireAdmin from '@/components/common/RequireAdmin';
import * as F from '@/components/common/Form/Form.styled';
import PageLayout from '@/components/layout/PageLayout';
import {
  ADMIN_BANNER,
  APPROVAL_ORGS,
  APPROVAL_TABS,
  type ApprovalStatusKey,
} from '@/constants/admin';
import { PATH, toPath } from '@/routes/paths';
import { useToast } from '@/stores/useToastStore';
import AdminSectionNav from './AdminSectionNav';
import * as S from './Admin.styled';

interface ApprovalItem {
  id: number;
  org: string;
  board: string;
  author: string;
  title: string;
  requestedAt: string;
  status: ApprovalStatusKey;
  /** 반려 사유 */
  reason?: string;
}

/** ADMN_002 · 게시물 승인 요청 / 승인 완료 / 반려 */
const INITIAL: ApprovalItem[] = [
  {
    id: 1,
    org: '멋쟁이사자처럼',
    board: '갤러리',
    author: '신유민',
    title: '중앙 해커톤 행사 사진 등록 요청합니다.',
    requestedAt: '2026.05.18 오전 11:00',
    status: 'request',
  },
  {
    id: 2,
    org: '팜시스템',
    board: '교육자료',
    author: '박지훈',
    title: '2026 축제 사이트 결과물 등록 요청합니다.',
    requestedAt: '2026.05.18 오전 11:00',
    status: 'request',
  },
  {
    id: 3,
    org: 'HI-SW 봉사단',
    board: '콘텐츠',
    author: '이수현',
    title: '지역 아동센터 교육봉사 후기 등록 요청합니다.',
    requestedAt: '2026.05.17 오후 3:20',
    status: 'request',
  },
  {
    id: 4,
    org: '멋쟁이사자처럼',
    board: '갤러리',
    author: '강근우',
    title: '아이디어톤 팀별 발표 사진 등록 요청합니다.',
    requestedAt: '2026.05.12 오후 1:05',
    status: 'done',
  },
  {
    id: 5,
    org: '팜시스템',
    board: '결과물',
    author: '최민서',
    title: '스마트팜 대시보드 산출물 등록 요청합니다.',
    requestedAt: '2026.05.09 오전 9:40',
    status: 'rejected',
    reason: '개인정보가 포함된 이미지가 있어 반려했습니다. 마스킹 후 재요청 바랍니다.',
  },
];

const ORG_FILTERS: FilterOption[] = APPROVAL_ORGS.map((org) => ({
  value: org === '전체' ? '' : org,
  label: org,
}));

const isApprovalStatus = (value: string): value is ApprovalStatusKey =>
  APPROVAL_TABS.some((tab) => tab.key === value);

const AdminApprovalPage = () => {
  const { status = 'request' } = useParams();
  const activeStatus: ApprovalStatusKey = isApprovalStatus(status) ? status : 'request';
  const activeIndex = APPROVAL_TABS.findIndex((tab) => tab.key === activeStatus);

  const toast = useToast();
  const [items, setItems] = useState(INITIAL);
  const [org, setOrg] = useState('');
  const [rejectTarget, setRejectTarget] = useState<ApprovalItem | null>(null);
  const [rejectReason, setRejectReason] = useState('');
  /** 반려 사유 미입력 상태로 반려를 시도했는지 — 입력창에 오류 표시 */
  const [reasonMissing, setReasonMissing] = useState(false);

  const visible = useMemo(
    () => items.filter((item) => item.status === activeStatus && (!org || item.org === org)),
    [items, activeStatus, org],
  );

  const updateStatus = (id: number, next: ApprovalStatusKey, reason?: string) =>
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: next, reason } : item)),
    );

  const handleApprove = (item: ApprovalItem) => {
    updateStatus(item.id, 'done');
    toast(`「${item.title}」 게시물을 승인했습니다`, 'success');
  };

  /** 반려 사유는 요청자에게 전달되므로 반드시 입력해야 한다 */
  const handleReject = () => {
    if (!rejectTarget) return;
    if (!rejectReason.trim()) {
      setReasonMissing(true);
      toast('반려 사유를 입력해 주세요', 'warning');
      return;
    }
    updateStatus(rejectTarget.id, 'rejected', rejectReason.trim());
    setRejectTarget(null);
    setRejectReason('');
    setReasonMissing(false);
    toast('게시물을 반려하고 사유를 요청자에게 전달했습니다', 'success');
  };

  const handleRestore = (item: ApprovalItem) => {
    updateStatus(item.id, 'request');
    toast('승인 요청 상태로 되돌렸습니다');
  };

  return (
    <PageLayout
      title={ADMIN_BANNER.title}
      description={ADMIN_BANNER.description}
      tabs={APPROVAL_TABS.map((tab) => ({
        label: tab.label,
        path: toPath(PATH.ADMN.APPROVAL_TAB, { status: tab.key }),
      }))}
      activeTabIndex={activeIndex}
    >
      <RequireAdmin>
        <AdminSectionNav />

        <S.Toolbar>
          <S.Total>총 {visible.length}건</S.Total>
          <FilterChips options={ORG_FILTERS} value={org} onChange={setOrg} label="소속 필터" />
        </S.Toolbar>

        {visible.length === 0 ? (
          <EmptyState message="해당 상태의 요청이 없습니다" />
        ) : (
          <S.CardList>
            {visible.map((item) => (
              <li key={item.id}>
                <S.Card>
                  <Badge tone="neutral">{item.board}</Badge>
                  <S.CardBody>
                    <S.CardTitle>
                      {item.org} | {item.title}
                    </S.CardTitle>
                    <S.CardMeta>
                      <span>{item.author}</span>
                      <span>{item.requestedAt}</span>
                    </S.CardMeta>
                    {item.reason && <S.CardMeta>반려 사유 · {item.reason}</S.CardMeta>}
                  </S.CardBody>

                  {activeStatus === 'request' && (
                    <S.CardActions>
                      <Button size="small" onClick={() => handleApprove(item)}>
                        승인
                      </Button>
                      <Button size="small" variant="outline" onClick={() => setRejectTarget(item)}>
                        반려
                      </Button>
                    </S.CardActions>
                  )}

                  {activeStatus === 'rejected' && (
                    <S.CardActions>
                      <Button size="small" variant="outline" onClick={() => handleRestore(item)}>
                        요청으로 되돌리기
                      </Button>
                    </S.CardActions>
                  )}
                </S.Card>
              </li>
            ))}
          </S.CardList>
        )}

        <Modal
          open={Boolean(rejectTarget)}
          message="게시물을 반려하시겠습니까?"
          description="반려 사유는 요청자에게 전달됩니다."
          confirmLabel="반려하기"
          cancelLabel="취소"
          onConfirm={handleReject}
          onCancel={() => {
            setRejectTarget(null);
            setRejectReason('');
            setReasonMissing(false);
          }}
        >
          <F.Textarea
            aria-label="반려 사유"
            placeholder="반려 사유를 입력해 주세요."
            value={rejectReason}
            style={{ minHeight: '7rem' }}
            $invalid={reasonMissing}
            onChange={(event) => {
              setRejectReason(event.target.value);
              if (event.target.value.trim()) setReasonMissing(false);
            }}
          />
          {reasonMissing && <F.ErrorText>반려 사유는 필수 입력입니다.</F.ErrorText>}
        </Modal>
      </RequireAdmin>
    </PageLayout>
  );
};

export default AdminApprovalPage;
