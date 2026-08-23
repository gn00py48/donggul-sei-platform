import styled from '@emotion/styled';
import { Link } from 'react-router-dom';
import { transientProps } from '@/styles/transientProps';

/** 운영관리 화면이 공유하는 블록 */

export const SectionNav = styled.nav`
  display: flex;
  gap: ${({ theme }) => theme.spacing.x2};
  margin-bottom: ${({ theme }) => theme.spacing.x8};
`;

export const SectionLink = styled(Link, transientProps)<{ $active: boolean }>`
  ${({ theme }) => theme.typography.body02Semibold};
  padding: ${({ theme }) => theme.spacing.x3} ${({ theme }) => theme.spacing.x5};
  border-radius: ${({ theme }) => theme.radius.pill};
  background-color: ${({ theme, $active }) =>
    $active ? theme.colors.primary : theme.colors.surfaceMuted};
  color: ${({ theme, $active }) =>
    $active ? theme.colors.textOnPrimary : theme.colors.textSecondary};

  &:hover {
    background-color: ${({ theme, $active }) =>
      $active ? theme.colors.primaryHover : theme.colors.primaryBg};
  }
`;

/** 소속 필터 (승인 화면 좌측) */
export const Toolbar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.x6};
  margin-bottom: ${({ theme }) => theme.spacing.x5};
`;

export const Total = styled.p`
  ${({ theme }) => theme.typography.heading08};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const CardList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x4};
`;

export const Card = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x6};
  padding: ${({ theme }) => theme.spacing.x6} ${({ theme }) => theme.spacing.x8};
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.xl};
`;

export const CardBody = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x2};
`;

export const CardMeta = styled.p`
  ${({ theme }) => theme.typography.body03Regular};
  display: flex;
  gap: ${({ theme }) => theme.spacing.x3};
  color: ${({ theme }) => theme.colors.textTertiary};
`;

export const CardTitle = styled.p`
  ${({ theme }) => theme.typography.body01Semibold};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const CardActions = styled.div`
  display: flex;
  flex-shrink: 0;
  gap: ${({ theme }) => theme.spacing.x2};
`;

export const BlockTitle = styled.h2`
  ${({ theme }) => theme.typography.heading06};
  margin: ${({ theme }) => theme.spacing.x12} 0 ${({ theme }) => theme.spacing.x5};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

/* ── 게시물 상세 프레임 (ADMN_004-02 수정 화면 · ADMN_004-01 업로드 미리보기 공유) ── */

/** 제목 밴드: 뒤로가기 + 제목 + 우측 버튼, 아래 작성자 · 일시 */
export const PostHeader = styled.header`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x4};
  padding-bottom: ${({ theme }) => theme.spacing.x6};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  margin-bottom: ${({ theme }) => theme.spacing.x10};
`;

export const PostTitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x4};
`;

/** 원형 뒤로가기 버튼 (Figma 상세 헤더의 chevron) */
export const BackButton = styled.button`
  ${({ theme }) => theme.typography.heading07};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: ${({ theme }) => theme.radius.pill};
  background-color: ${({ theme }) => theme.colors.primaryBg};
  color: ${({ theme }) => theme.colors.primary};

  &:hover {
    background-color: ${({ theme }) => theme.colors.primaryLight};
  }
`;

export const PostTitle = styled.h2`
  ${({ theme }) => theme.typography.heading04};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

/** 제목 우측 수정하기 / 취소 · 수정완료 버튼 묶음 */
export const PostHeadActions = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.x2};
  margin-left: auto;
`;

export const PostMetaRow = styled.div`
  ${({ theme }) => theme.typography.body02Regular};
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: ${({ theme }) => theme.colors.textTertiary};
`;

export const PostAuthor = styled.span`
  ${({ theme }) => theme.typography.body01Semibold};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const PostBody = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  margin: ${({ theme }) => theme.spacing.x8} 0;
  color: ${({ theme }) => theme.colors.textPrimary};
  white-space: pre-line;
`;

/** 취업 수기 상단 스펙 한 줄 */
export const PostSpec = styled.p`
  ${({ theme }) => theme.typography.heading08};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

/** 대표 이미지 폭 — 공지는 좁게($wide=false), 콘텐츠는 본문 가득. 라운드는 여기서 처리 */
export const PostImage = styled.div<{ $wide?: boolean }>`
  max-width: ${({ $wide }) => ($wide ? 'none' : '32rem')};
  border-radius: ${({ theme }) => theme.radius.xl};
  overflow: hidden;
`;

export const AttachmentRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x4};
  padding: ${({ theme }) => theme.spacing.x5} ${({ theme }) => theme.spacing.x6};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
`;

export const AttachmentName = styled.span`
  ${({ theme }) => theme.typography.body01Semibold};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const AttachmentLinks = styled.div`
  ${({ theme }) => theme.typography.body01Regular};
  display: flex;
  gap: ${({ theme }) => theme.spacing.x6};
  margin-left: auto;
  color: ${({ theme }) => theme.colors.textSecondary};

  button {
    color: inherit;

    &:hover {
      color: ${({ theme }) => theme.colors.primary};
    }
  }
`;

/** 이전글 · 다음글 내비게이션 (공지 하단) */
export const PrevNextNav = styled.div`
  display: flex;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.x8};
  margin-top: ${({ theme }) => theme.spacing.x10};
  padding: ${({ theme }) => theme.spacing.x6} ${({ theme }) => theme.spacing.x8};
  background-color: ${({ theme }) => theme.colors.backgroundGray};
  border-radius: ${({ theme }) => theme.radius.lg};
`;

export const PrevNextItem = styled.div<{ $align?: 'right' }>`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x2};
  text-align: ${({ $align }) => $align ?? 'left'};
`;

export const PrevNextLabel = styled.span`
  ${({ theme }) => theme.typography.body01Semibold};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const PrevNextTitle = styled.span`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
`;

/** 조회수 · 공감 · 댓글 (취업 수기 하단) */
export const PostStats = styled.p`
  ${({ theme }) => theme.typography.body02Regular};
  display: flex;
  gap: ${({ theme }) => theme.spacing.x6};
  margin-top: ${({ theme }) => theme.spacing.x8};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

/** 본문 하단 가운데 버튼 (목록 · 업로드) */
export const CenterAction = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.x3};
  margin-top: ${({ theme }) => theme.spacing.x12};
`;

/** 가운데 확인 문구 (업로드 하시겠습니까?) */
export const CenterGuide = styled.p`
  ${({ theme }) => theme.typography.heading07};
  margin-top: ${({ theme }) => theme.spacing.x12};
  color: ${({ theme }) => theme.colors.textPrimary};
  text-align: center;
`;

/* ── 글 작성 폼 행 (ADMN_004-01 2단계 · 라벨 좌측 배치) ── */

export const FormRow = styled.div`
  display: grid;
  grid-template-columns: 9rem minmax(0, 1fr);
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x6};
  padding: ${({ theme }) => theme.spacing.x5} 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};

  ${({ theme }) => theme.media.mobile} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const FormRowLabel = styled.label`
  ${({ theme }) => theme.typography.body01Semibold};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const FormRowControl = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x2};
  max-width: 46rem;
`;

/** 해시태그 3칸 나란히 */
export const HashtagRow = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.x3};

  input {
    max-width: 11rem;
  }
`;
