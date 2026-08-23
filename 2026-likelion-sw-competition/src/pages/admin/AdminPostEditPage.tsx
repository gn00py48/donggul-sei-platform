import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import styled from '@emotion/styled';
import Badge from '@/components/common/Badge';
import Button from '@/components/common/Button';
import EmptyState from '@/components/common/EmptyState';
import Modal from '@/components/common/Modal';
import RequireAdmin from '@/components/common/RequireAdmin';
import Thumbnail from '@/components/common/Thumbnail';
import * as F from '@/components/common/Form/Form.styled';
import PageLayout from '@/components/layout/PageLayout';
import { ADMIN_BANNER } from '@/constants/admin';
import { ADMIN_POSTS, type AdminPost } from '@/mocks/fixtures/admin';
import { downloadMockFile, notifyMock } from '@/utils/prototype';
import AdminSectionNav from './AdminSectionNav';
import * as S from './Admin.styled';

/**
 * ADMN_004-02 · 운영관리 > 게시물 수정.
 * Figma 「수정 → 수정 중 → 수정 완료」 3화면을 한 페이지의 상태 전이(읽기 → 편집 → 완료 모달)로 구현한다.
 *   공지      41:25511(수정) · 41:25521(수정 중) · 41:25532(수정 완료)
 *   콘텐츠    41:25478(수정) · 41:25488(수정 중) · 41:25499(수정 완료)
 *   취업 수기 41:24670(수정) · 41:24704(수정 중) · 41:24739(수정 완료)
 * 대상 유형은 fixture 의 type 필드(notice / content / story)로 판별해 폼 구성을 분기한다.
 */

/** 편집 모드에서 제목 입력이 헤더 폭을 채우도록 */
const TitleEditWrap = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x2};
`;

/** 본문 편집 영역 여백 */
const BodyField = styled(F.Field)`
  margin: ${({ theme }) => theme.spacing.x8} 0;
`;

/** 첨부 행 상단 여백 (공지) */
const SpacedAttachmentRow = styled(S.AttachmentRow)`
  margin-top: ${({ theme }) => theme.spacing.x8};
`;

const schema = z.object({
  title: z.string().min(1, '제목을 입력해 주세요.'),
  body: z.string().min(1, '본문을 입력해 주세요.'),
  /** 취업 수기 전용 — 다른 유형에서는 노출하지 않는다 */
  spec: z.string(),
  link: z.string(),
});

type FormValues = z.infer<typeof schema>;

const toFormValues = (post: AdminPost): FormValues => ({
  title: post.title,
  body: post.body,
  spec: post.spec ?? '',
  link: post.link ?? '',
});

const AdminPostEditPage = () => {
  const navigate = useNavigate();
  const { postId } = useParams();
  const [posts, setPosts] = useState(ADMIN_POSTS);
  const post = posts.find((item) => item.id === Number(postId));

  const [editing, setEditing] = useState(false);
  const [doneOpen, setDoneOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: 'onChange',
    defaultValues: post ? toFormValues(post) : undefined,
  });

  const startEdit = () => {
    if (!post) return;
    reset(toFormValues(post));
    setEditing(true);
  };

  const cancelEdit = () => {
    if (!post) return;
    reset(toFormValues(post));
    setEditing(false);
  };

  /** 수정완료 → 목업 데이터 갱신 후 완료 모달 (Figma 수정 완료 화면) */
  const onSubmit = (values: FormValues) => {
    if (!post) return;
    setPosts((prev) =>
      prev.map((item) =>
        item.id === post.id
          ? {
              ...item,
              title: values.title.trim(),
              body: values.body.trim(),
              spec: item.type === 'story' ? values.spec.trim() : item.spec,
              link: item.type === 'story' ? values.link.trim() : item.link,
            }
          : item,
      ),
    );
    setEditing(false);
    setDoneOpen(true);
  };

  return (
    <PageLayout title={ADMIN_BANNER.title} description={ADMIN_BANNER.description} showTabBar={false}>
      <RequireAdmin>
        <AdminSectionNav />

        {!post ? (
          <EmptyState
            message="게시물을 찾을 수 없습니다"
            hint="목록에서 수정할 게시물을 다시 선택해 주세요."
          />
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <S.PostHeader>
              <S.PostTitleRow>
                <S.BackButton type="button" aria-label="뒤로 가기" onClick={() => navigate(-1)}>
                  ‹
                </S.BackButton>

                {editing ? (
                  <TitleEditWrap>
                    <F.Input
                      aria-label="제목"
                      $invalid={Boolean(errors.title)}
                      {...register('title')}
                    />
                    {errors.title && <F.ErrorText>{errors.title.message}</F.ErrorText>}
                  </TitleEditWrap>
                ) : (
                  <S.PostTitle>{post.title}</S.PostTitle>
                )}

                <S.PostHeadActions>
                  {editing ? (
                    <>
                      <Button type="button" variant="outline" onClick={cancelEdit}>
                        취소
                      </Button>
                      <Button type="submit">수정완료</Button>
                    </>
                  ) : (
                    <Button type="button" onClick={startEdit}>
                      수정하기
                    </Button>
                  )}
                </S.PostHeadActions>
              </S.PostTitleRow>

              <S.PostMetaRow>
                <span>
                  작성자 <S.PostAuthor>{post.author}</S.PostAuthor>
                </span>
                <span>{post.createdAt}</span>
              </S.PostMetaRow>

              <Badge tone="neutral">{post.board}</Badge>
            </S.PostHeader>

            {/* 취업 수기 상단 스펙 한 줄 */}
            {post.type === 'story' &&
              (editing ? (
                <F.Field>
                  <F.Label htmlFor="spec">스펙 요약</F.Label>
                  <F.Input id="spec" {...register('spec')} />
                </F.Field>
              ) : (
                post.spec && <S.PostSpec>{post.spec}</S.PostSpec>
              ))}

            {/* 본문 */}
            {editing ? (
              <BodyField>
                <F.Label htmlFor="body">본문</F.Label>
                <F.Textarea id="body" $invalid={Boolean(errors.body)} {...register('body')} />
                {errors.body && <F.ErrorText>{errors.body.message}</F.ErrorText>}
              </BodyField>
            ) : (
              <>
                {/* 콘텐츠는 이미지가 본문보다 먼저 온다 (Figma 41:25478) */}
                {post.type === 'content' && (
                  <S.PostImage $wide>
                    <Thumbnail src={post.image} label={post.imageLabel ?? post.board} />
                  </S.PostImage>
                )}

                <S.PostBody>{post.body}</S.PostBody>

                {post.type === 'notice' && (
                  <S.PostImage>
                    <Thumbnail src={post.image} label={post.imageLabel ?? post.board} />
                  </S.PostImage>
                )}
              </>
            )}

            {/* 참고 링크 (취업 수기) */}
            {post.type === 'story' &&
              (editing ? (
                <F.Field>
                  <F.Label htmlFor="link">참고 링크</F.Label>
                  <F.Input id="link" placeholder="https://" {...register('link')} />
                </F.Field>
              ) : (
                post.link && <S.PostBody>{post.link}</S.PostBody>
              ))}

            {/* 첨부 파일 (공지) — 수정 모드에서도 유지 표시 */}
            {post.type === 'notice' && post.attachment && (
              <SpacedAttachmentRow>
                <S.AttachmentName>{post.attachment}</S.AttachmentName>
                <S.AttachmentLinks>
                  {/* 목업 파일이지만 실제 브라우저 다운로드가 일어난다 */}
                  <button type="button" onClick={() => downloadMockFile(post.attachment ?? '')}>
                    다운로드 ›
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      notifyMock('실제 서비스에서는 첨부 파일을 새 창에서 바로 볼 수 있습니다')
                    }
                  >
                    바로보기 ›
                  </button>
                </S.AttachmentLinks>
              </SpacedAttachmentRow>
            )}

            {/* 조회수 · 공감 · 댓글 (취업 수기) */}
            {post.type === 'story' && post.stats && !editing && (
              <S.PostStats>
                <span>조회수 {post.stats.views}</span>
                <span>공감 {post.stats.likes}</span>
                <span>댓글 {post.stats.comments}</span>
              </S.PostStats>
            )}

            {/* 이전글 · 다음글 (공지) */}
            {post.type === 'notice' && !editing && (
              <S.PrevNextNav>
                <S.PrevNextItem>
                  <S.PrevNextLabel>‹ 이전글</S.PrevNextLabel>
                  <S.PrevNextTitle>{post.prevTitle ?? '이전글이 없습니다'}</S.PrevNextTitle>
                </S.PrevNextItem>
                <S.PrevNextItem $align="right">
                  <S.PrevNextLabel>다음글 ›</S.PrevNextLabel>
                  <S.PrevNextTitle>{post.nextTitle ?? '다음글이 없습니다'}</S.PrevNextTitle>
                </S.PrevNextItem>
              </S.PrevNextNav>
            )}

            {!editing && (
              <S.CenterAction>
                <Button as={Link} to={post.listPath} variant="outline" size="large">
                  목록
                </Button>
              </S.CenterAction>
            )}
          </form>
        )}

        {/* 수정 완료 모달 — 문구는 유형별 Figma 시안을 따른다 */}
        <Modal
          open={doneOpen}
          message={post?.doneMessage ?? '수정이 완료되었습니다.'}
          confirmLabel="닫기"
          onConfirm={() => setDoneOpen(false)}
        />
      </RequireAdmin>
    </PageLayout>
  );
};

export default AdminPostEditPage;
