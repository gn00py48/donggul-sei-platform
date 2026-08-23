import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from '@emotion/styled';
import Badge from '@/components/common/Badge';
import Button from '@/components/common/Button';
import Modal from '@/components/common/Modal';
import RequireAdmin from '@/components/common/RequireAdmin';
import Thumbnail from '@/components/common/Thumbnail';
import * as F from '@/components/common/Form/Form.styled';
import PageLayout from '@/components/layout/PageLayout';
import { ADMIN_BANNER, POST_STEPS, POST_TARGETS } from '@/constants/admin';
import { PATH } from '@/routes/paths';
import { useAuthStore } from '@/stores/useAuthStore';
import { useDemoStore } from '@/stores/useDemoStore';
import { useToast } from '@/stores/useToastStore';
import { notifyMock } from '@/utils/prototype';
import AdminSectionNav from './AdminSectionNav';
import * as S from './Admin.styled';

const Guide = styled.p`
  ${({ theme }) => theme.typography.heading08};
  margin-bottom: ${({ theme }) => theme.spacing.x8};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const TargetGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.x8};

  ${({ theme }) => theme.media.laptop} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${({ theme }) => theme.media.mobile} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const MenuTitle = styled.p`
  ${({ theme }) => theme.typography.heading07};
  margin-bottom: ${({ theme }) => theme.spacing.x4};
  color: ${({ theme }) => theme.colors.primary};
  text-align: center;
`;

const BoardList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x2};
`;

const BoardButton = styled.button<{ $active: boolean }>`
  ${({ theme }) => theme.typography.body01Regular};
  width: 100%;
  padding: ${({ theme }) => theme.spacing.x3} ${({ theme }) => theme.spacing.x4};
  border-radius: ${({ theme }) => theme.radius.md};
  text-align: center;
  background-color: ${({ theme, $active }) => ($active ? theme.colors.primaryBg : 'transparent')};
  color: ${({ theme, $active }) => ($active ? theme.colors.primary : theme.colors.textSecondary)};
  font-weight: ${({ $active }) => ($active ? 600 : 400)};

  &:hover {
    background-color: ${({ theme }) => theme.colors.primaryBg};
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const StepActions = styled.div`
  display: flex;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.x3};
  margin-top: ${({ theme }) => theme.spacing.x12};
`;

interface PostDraft {
  board: string;
  date: string;
  title: string;
  body: string;
  /** Figma 2단계의 해시태그 3칸 */
  hashtags: [string, string, string];
  link: string;
  pinned: boolean;
}

const EMPTY: PostDraft = {
  board: '',
  date: '',
  title: '',
  body: '',
  hashtags: ['', '', ''],
  link: '',
  pinned: false,
};

/**
 * 업로드 시 실제 목록에 반영되는 게시판.
 * 보리마당 목록 화면(BoardListPage)이 데모 저장소를 합쳐 보여 주므로
 * 여기 등록한 글은 새로고침해도 목록 맨 위에 남는다.
 */
const BOARD_LINKS: Record<string, { key: string; listPath: string; category?: string }> = {
  '보리마당 · 공지사항': { key: 'notice', listPath: PATH.COMM.NOTICE },
  '보리마당 · 보리이야기': { key: 'story', listPath: PATH.COMM.STORY, category: '운영진 노트' },
};

/**
 * ADMN_004-01 · 운영관리 > 게시물 등록.
 * Figma 3단계: 글 유형 선택(41:25107) → 글 작성(41:25159) → 업로드(41:25254).
 */
const AdminPostNewPage = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const user = useAuthStore((state) => state.user);
  const addPost = useDemoStore((state) => state.addPost);
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<PostDraft>(EMPTY);
  const [doneOpen, setDoneOpen] = useState(false);

  const update = <K extends keyof PostDraft>(key: K, value: PostDraft[K]) =>
    setDraft((prev) => ({ ...prev, [key]: value }));

  const updateHashtag = (index: number, value: string) =>
    setDraft((prev) => {
      const next = [...prev.hashtags] as PostDraft['hashtags'];
      next[index] = value;
      return { ...prev, hashtags: next };
    });

  const canGoWrite = Boolean(draft.board);
  const canUpload = Boolean(draft.title.trim() && draft.body.trim());
  const tags = draft.hashtags.filter((tag) => tag.trim());

  /** 완료 모달 확인 → 실제 등록 후 해당 목록으로 이동 */
  const finishUpload = () => {
    const link = BOARD_LINKS[draft.board];
    setDoneOpen(false);

    if (link) {
      addPost(link.key, {
        title: draft.title.trim(),
        author: user?.name ?? '관리자',
        category: link.category,
        body: draft.body.trim(),
      });
      toast('게시물을 등록했습니다. 목록 맨 위에서 확인해 보세요', 'success');
    } else {
      // 보리마당 외 게시판은 목록 화면이 데모 저장소를 읽지 않아 안내만 한다
      notifyMock(`실제 서비스에서는 「${draft.board}」 게시판에 게시됩니다`);
    }

    setDraft(EMPTY);
    setStep(0);
    navigate(link ? link.listPath : PATH.ADMN.DASHBOARD);
  };

  return (
    <PageLayout
      title={ADMIN_BANNER.title}
      description={ADMIN_BANNER.description}
      tabs={POST_STEPS.map((label, index) => ({
        label: `${index + 1}. ${label}`,
        path: PATH.ADMN.POST_NEW,
      }))}
      activeTabIndex={step}
    >
      <RequireAdmin>
        <AdminSectionNav />

        {/* 1단계 · 글 유형 선택 (41:25107) — 메뉴별 게시판 컬럼 */}
        {step === 0 && (
          <>
            <Guide>업로드할 글의 유형을 선택해주세요.</Guide>
            <TargetGrid>
              {POST_TARGETS.map((target) => (
                <div key={target.menu}>
                  <MenuTitle>{target.menu}</MenuTitle>
                  <BoardList>
                    {target.boards.map((board) => {
                      const value = `${target.menu} · ${board}`;
                      return (
                        <li key={value}>
                          <BoardButton
                            type="button"
                            $active={draft.board === value}
                            onClick={() => update('board', value)}
                          >
                            {board}
                          </BoardButton>
                        </li>
                      );
                    })}
                  </BoardList>
                </div>
              ))}
            </TargetGrid>

            <StepActions>
              <Button size="large" disabled={!canGoWrite} onClick={() => setStep(1)}>
                다음 단계
              </Button>
            </StepActions>
          </>
        )}

        {/* 2단계 · 글 작성 (41:25159) — 라벨 좌측 배치 폼 */}
        {step === 1 && (
          <>
            <Guide>
              {draft.board} <Badge tone="neutral">선택됨</Badge>
            </Guide>

            <S.FormRow>
              <S.FormRowLabel htmlFor="date">날짜</S.FormRowLabel>
              <S.FormRowControl>
                <F.Input
                  id="date"
                  type="date"
                  value={draft.date}
                  onChange={(event) => update('date', event.target.value)}
                />
              </S.FormRowControl>
            </S.FormRow>

            <S.FormRow>
              <S.FormRowLabel htmlFor="title">
                제목<F.Required aria-hidden>*</F.Required>
              </S.FormRowLabel>
              <S.FormRowControl>
                <F.Input
                  id="title"
                  placeholder="제목을 작성해주세요"
                  value={draft.title}
                  onChange={(event) => update('title', event.target.value)}
                />
              </S.FormRowControl>
            </S.FormRow>

            <S.FormRow>
              <S.FormRowLabel htmlFor="body">
                본문<F.Required aria-hidden>*</F.Required>
              </S.FormRowLabel>
              <S.FormRowControl>
                <F.Textarea
                  id="body"
                  placeholder="본문을 입력하세요."
                  value={draft.body}
                  onChange={(event) => update('body', event.target.value)}
                />
              </S.FormRowControl>
            </S.FormRow>

            <S.FormRow>
              <S.FormRowLabel htmlFor="hashtag-1">해시태그</S.FormRowLabel>
              <S.FormRowControl>
                <S.HashtagRow>
                  {draft.hashtags.map((tag, index) => (
                    <F.Input
                      /* 고정 3칸이라 인덱스 키가 안전하다 */
                      key={`hashtag-${index + 1}`}
                      id={`hashtag-${index + 1}`}
                      placeholder="#"
                      value={tag}
                      onChange={(event) => updateHashtag(index, event.target.value)}
                    />
                  ))}
                </S.HashtagRow>
              </S.FormRowControl>
            </S.FormRow>

            <S.FormRow>
              <S.FormRowLabel htmlFor="image">이미지</S.FormRowLabel>
              <S.FormRowControl>
                <F.Input id="image" type="file" accept="image/*" multiple />
              </S.FormRowControl>
            </S.FormRow>

            <S.FormRow>
              <S.FormRowLabel htmlFor="file">파일</S.FormRowLabel>
              <S.FormRowControl>
                <F.Input id="file" type="file" multiple />
              </S.FormRowControl>
            </S.FormRow>

            <S.FormRow>
              <S.FormRowLabel htmlFor="link">링크</S.FormRowLabel>
              <S.FormRowControl>
                <F.Input
                  id="link"
                  placeholder="링크 첨부"
                  value={draft.link}
                  onChange={(event) => update('link', event.target.value)}
                />
              </S.FormRowControl>
            </S.FormRow>

            <S.FormRow>
              <S.FormRowLabel as="span">공지사항 고정 여부</S.FormRowLabel>
              <S.FormRowControl>
                {/* Figma의 미적용 / 적용 토글 버튼 */}
                <S.CardActions>
                  <Button
                    type="button"
                    size="small"
                    variant={draft.pinned ? 'outline' : 'primary'}
                    onClick={() => update('pinned', false)}
                  >
                    미적용
                  </Button>
                  <Button
                    type="button"
                    size="small"
                    variant={draft.pinned ? 'primary' : 'outline'}
                    onClick={() => update('pinned', true)}
                  >
                    적용
                  </Button>
                </S.CardActions>
              </S.FormRowControl>
            </S.FormRow>

            <StepActions>
              <Button size="large" variant="outline" onClick={() => setStep(0)}>
                이전
              </Button>
              <Button size="large" disabled={!canUpload} onClick={() => setStep(2)}>
                완료
              </Button>
            </StepActions>
          </>
        )}

        {/* 3단계 · 업로드 (41:25254) — 게시물 상세 형태 미리보기 + 확인 */}
        {step === 2 && (
          <>
            <S.PostHeader>
              <S.PostTitleRow>
                <S.PostTitle>{draft.title}</S.PostTitle>
                <S.PostHeadActions>
                  <Badge tone="neutral">{draft.board}</Badge>
                  {draft.pinned && <Badge tone="accent">상단 고정</Badge>}
                </S.PostHeadActions>
              </S.PostTitleRow>
              <S.PostMetaRow>
                <span>
                  작성자 <S.PostAuthor>{user?.name ?? '관리자'}</S.PostAuthor>
                </span>
                <span>{draft.date || '날짜 미지정'}</span>
              </S.PostMetaRow>
            </S.PostHeader>

            <S.PostImage $wide>
              <Thumbnail label={draft.board || '게시물 이미지'} />
            </S.PostImage>

            <S.PostBody>{draft.body}</S.PostBody>
            {draft.link && <S.PostBody>{draft.link}</S.PostBody>}
            {tags.length > 0 && (
              <S.PostStats>
                {tags.map((tag) => (
                  <span key={tag}>{tag.startsWith('#') ? tag : `#${tag}`}</span>
                ))}
              </S.PostStats>
            )}

            <S.CenterGuide>업로드 하시겠습니까?</S.CenterGuide>
            <StepActions>
              <Button size="large" variant="outline" onClick={() => setStep(1)}>
                수정하기
              </Button>
              <Button size="large" onClick={() => setDoneOpen(true)}>
                업로드
              </Button>
            </StepActions>
          </>
        )}

        <Modal open={doneOpen} message="게시물 등록이 완료되었습니다." onConfirm={finishUpload} />
      </RequireAdmin>
    </PageLayout>
  );
};

export default AdminPostNewPage;
