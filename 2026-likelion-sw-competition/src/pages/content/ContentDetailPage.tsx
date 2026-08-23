import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import styled from '@emotion/styled';
import { getContentDetail } from '@/apis/services';
import { queryKeys } from '@/apis/queryKeys';
import Button from '@/components/common/Button';
import EmptyState from '@/components/common/EmptyState';
import Loading from '@/components/common/Loading';
import Thumbnail from '@/components/common/Thumbnail';
import PageLayout from '@/components/layout/PageLayout';
import { useContentPage } from '@/hooks/useContentPage';
import { PATH } from '@/routes/paths';
import { copyCurrentLink, downloadMockFile } from '@/utils/prototype';

/* ── 표준형 (행사스케치 41:24044 · 자료실 41:24053 · 카드뉴스 120:21348
      결실마당 72:12346 / 72:12398 / 72:14214 · 연등모임 77:15277 / 77:15329) ── */

const Author = styled.p`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textTertiary};

  strong {
    ${({ theme }) => theme.typography.body01Semibold};
    margin-left: ${({ theme }) => theme.spacing.x2};
    color: ${({ theme }) => theme.colors.textPrimary};
  }
`;

const DateText = styled.time`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
  white-space: nowrap;
`;

const Body = styled.div`
  ${({ theme }) => theme.typography.body01Regular};
  min-height: 10rem;
  padding: ${({ theme }) => theme.spacing.x8} 0;
  color: ${({ theme }) => theme.colors.textSecondary};
  white-space: pre-line;
`;

/** 자료실 첨부 — Figma 표준형에는 없으나 첨부가 있는 콘텐츠는 기능상 노출한다 */
const FileBox = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x4};
  padding: ${({ theme }) => theme.spacing.x5};
  background-color: ${({ theme }) => theme.colors.primarySurface};
  border-radius: ${({ theme }) => theme.radius.lg};
`;

const FileName = styled.span`
  ${({ theme }) => theme.typography.body02Semibold};
  flex: 1;
  color: ${({ theme }) => theme.colors.primaryDark};
`;

const FileMeta = styled.span`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
`;

const Footer = styled.div`
  display: flex;
  justify-content: center;
  margin-top: ${({ theme }) => theme.spacing.x10};
`;

/* ── 숏폼형 (CONT_004-02 · 41:24062) — 세로 영상 플레이어 ── */

const Player = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 22.5rem) minmax(0, 1fr);
  gap: ${({ theme }) => theme.spacing.x8};
  align-items: end;

  ${({ theme }) => theme.media.tablet} {
    grid-template-columns: minmax(0, 1fr);
    justify-items: center;
  }
`;

const PlayerInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x2};
  padding-bottom: ${({ theme }) => theme.spacing.x6};
`;

const PlayerAuthor = styled.p`
  ${({ theme }) => theme.typography.body03Semibold};
  color: ${({ theme }) => theme.colors.primary};
`;

const PlayerTitle = styled.h2`
  ${({ theme }) => theme.typography.heading06};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const PlayerDate = styled.time`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
`;

const PlayerRail = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing.x2};
  padding-bottom: ${({ theme }) => theme.spacing.x6};

  ${({ theme }) => theme.media.tablet} {
    flex-direction: row;
    align-items: center;
    gap: ${({ theme }) => theme.spacing.x6};
  }
`;

const RailItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x1};

  & + & {
    margin-top: ${({ theme }) => theme.spacing.x5};

    ${({ theme }) => theme.media.tablet} {
      margin-top: 0;
    }
  }
`;

const RailButton = styled.button<{ $active?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3rem;
  height: 3rem;
  border-radius: ${({ theme }) => theme.radius.pill};
  background-color: ${({ theme, $active }) =>
    $active ? theme.colors.primaryBg : theme.colors.backgroundGray};
  color: ${({ theme, $active }) => ($active ? theme.colors.primary : theme.colors.textPrimary)};

  &:hover {
    background-color: ${({ theme }) => theme.colors.primaryBg};
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const RailCount = styled.span`
  ${({ theme }) => theme.typography.body03Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

/* ── 자료집형 (RSLT_004-02 · 72:14243) — 공감·조회수 + 다운로드 + 소개 박스 ── */

const StatRow = styled.div`
  ${({ theme }) => theme.typography.body02Regular};
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: ${({ theme }) => theme.spacing.x4};
  color: ${({ theme }) => theme.colors.textTertiary};
`;

/** 자료집형 공감 — 누르면 숫자가 오르고 하트가 채워진다 (로컬 상태) */
const LikeButton = styled.button<{ $active?: boolean }>`
  ${({ theme }) => theme.typography.body02Regular};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x2};
  color: ${({ theme, $active }) => ($active ? theme.colors.primary : theme.colors.textTertiary)};

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

/** 첨부 바로보기 인라인 미리보기 — 서버가 없어 예시 문서를 보여준다 */
const Preview = styled.div`
  margin-top: ${({ theme }) => theme.spacing.x4};
  padding: ${({ theme }) => theme.spacing.x8};
  background-color: ${({ theme }) => theme.colors.backgroundGray};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
`;

const PreviewName = styled.p`
  ${({ theme }) => theme.typography.body02Semibold};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const PreviewBody = styled.p`
  ${({ theme }) => theme.typography.body02Regular};
  margin-top: ${({ theme }) => theme.spacing.x4};
  color: ${({ theme }) => theme.colors.textSecondary};
  white-space: pre-line;
`;

const DownloadBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x4};
  margin-top: ${({ theme }) => theme.spacing.x8};
  padding: ${({ theme }) => theme.spacing.x4} ${({ theme }) => theme.spacing.x5};
  background-color: ${({ theme }) => theme.colors.backgroundGray};
  border-radius: ${({ theme }) => theme.radius.pill};
`;

const DownloadLabel = styled.span`
  ${({ theme }) => theme.typography.body02Semibold};
  color: ${({ theme }) => theme.colors.textPrimary};
  white-space: nowrap;
`;

const FileChip = styled.button`
  ${({ theme }) => theme.typography.body03Regular};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x2};
  padding: ${({ theme }) => theme.spacing.x2} ${({ theme }) => theme.spacing.x4};
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.pill};
  color: ${({ theme }) => theme.colors.textSecondary};

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const SectionTitle = styled.h2`
  ${({ theme }) => theme.typography.heading06};
  margin: ${({ theme }) => theme.spacing.x12} 0 ${({ theme }) => theme.spacing.x5};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const SectionBox = styled.div`
  ${({ theme }) => theme.typography.body01Regular};
  padding: ${({ theme }) => theme.spacing.x6};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
  color: ${({ theme }) => theme.colors.textSecondary};
  white-space: pre-line;
`;

const HeartIcon = ({ filled }: { filled?: boolean }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path
      d="M12 20.5 4.6 13a4.9 4.9 0 0 1 0-6.9 4.7 4.7 0 0 1 6.8 0l.6.6.6-.6a4.7 4.7 0 0 1 6.8 0 4.9 4.9 0 0 1 0 6.9L12 20.5Z"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

const ShareIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path
      d="M13 5.5 19 11l-6 5.5V13c-4.5 0-7.5 1.5-9.5 4.5.5-5.5 3.5-9 9.5-9V5.5Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * 콘텐츠 상세 (공덕나눔 · 결실마당 · 연등모임 공통).
 * 화면별 본문 형태는 contentPages.ts 설정으로 분기한다.
 * - 표준형          : 작성자 줄 + 대표 이미지 + 본문 + 목록 보기
 * - 숏폼형 (ratio)   : 세로 영상 플레이어 + 좋아요·공유 레일
 * - 자료집형(fileBased): 공감·조회수 + 다운로드 칩 + 소개 박스
 */
const ContentDetailPage = () => {
  const { config, listPath } = useContentPage();
  const { contentId = '' } = useParams();

  const { data, isPending, isError } = useQuery({
    queryKey: queryKeys.contents.detail(config?.fixture ?? '', contentId),
    queryFn: () => getContentDetail(config!.fixture, contentId),
    enabled: Boolean(config && contentId),
  });

  // 좋아요·공감 — 서버가 없어 로컬 상태로 증감·눌림 표시만 한다
  const [liked, setLiked] = useState(false);
  // 첨부 바로보기 인라인 미리보기 토글
  const [previewOpen, setPreviewOpen] = useState(false);

  if (!config) return <Navigate to={PATH.NOT_FOUND} replace />;

  const likeCount = (count: number) => count + (liked ? 1 : 0);

  const isShortform = Boolean(config.ratio);
  const fileNoun = config.fileNoun ?? '자료';

  // 숏폼은 배너에 화면명만 보여주고, 나머지는 게시글 제목을 배너 제목으로 쓴다 (Figma 상세 규칙)
  const bannerTitle = isShortform ? config.title : (data?.title ?? config.title);

  return (
    <PageLayout
      title={bannerTitle}
      showTabBar={false}
      backTo={listPath}
      meta={
        data &&
        !isShortform && (
          <>
            <Author>
              작성자<strong>{data.author ?? data.category}</strong>
            </Author>
            <DateText>{data.date}</DateText>
          </>
        )
      }
    >
      {isPending ? (
        <Loading />
      ) : isError || !data ? (
        <>
          <EmptyState message="콘텐츠를 찾을 수 없습니다" hint="목록에서 다시 선택해 주세요." />
          <Footer>
            <Button as={Link} to={listPath} variant="outline" size="large">
              목록 보기
            </Button>
          </Footer>
        </>
      ) : isShortform ? (
        /* ── 숏폼형 ── */
        <Player>
          <PlayerInfo>
            <PlayerAuthor>{data.author ?? data.category}</PlayerAuthor>
            <PlayerTitle>{data.title}</PlayerTitle>
            <PlayerDate>{data.date}</PlayerDate>
          </PlayerInfo>
          <Thumbnail
            src={data.thumbnailUrl}
            label={data.category}
            ratio={config.ratio}
            radius="0.75rem"
          />
          <PlayerRail>
            <RailItem>
              {/* 좋아요 — 로컬 상태로 숫자 증감 + 눌린 상태 표시 */}
              <RailButton
                type="button"
                aria-label="좋아요"
                aria-pressed={liked}
                $active={liked}
                onClick={() => setLiked((prev) => !prev)}
              >
                <HeartIcon filled={liked} />
              </RailButton>
              <RailCount>{likeCount(data.views)}</RailCount>
            </RailItem>
            <RailItem>
              {/* 공유 — 현재 화면 주소를 실제로 클립보드에 복사한다 */}
              <RailButton type="button" aria-label="공유" onClick={() => copyCurrentLink('영상 링크')}>
                <ShareIcon />
              </RailButton>
              <RailCount>공유</RailCount>
            </RailItem>
          </PlayerRail>
        </Player>
      ) : (
        <>
          <Thumbnail
            src={data.thumbnailUrl}
            label={data.category}
            ratio="16 / 9"
            radius="0.75rem"
          />

          {config.fileBased ? (
            /* ── 자료집형 ── */
            <>
              {/* Figma 는 공감·조회수를 좌우로 배치한다. 목업에는 공감 수가 없어 조회수를 함께 쓴다 */}
              <StatRow>
                {/* 공감 — 로컬 상태로 숫자 증감 + 눌린 상태 표시 */}
                <LikeButton
                  type="button"
                  aria-pressed={liked}
                  $active={liked}
                  onClick={() => setLiked((prev) => !prev)}
                >
                  <HeartIcon filled={liked} />
                  공감 {likeCount(data.views)}
                </LikeButton>
                <span>조회수 {data.views}</span>
              </StatRow>

              {data.fileName && (
                <DownloadBar>
                  <DownloadLabel>{fileNoun} 다운로드</DownloadLabel>
                  {/* 프로토타입 — 예시 파일을 실제로 내려받는다 */}
                  <FileChip type="button" onClick={() => downloadMockFile(data.fileName!)}>
                    ↓ {data.fileName}
                    {data.fileSize && ` (${data.fileSize})`}
                  </FileChip>
                  <FileChip
                    type="button"
                    aria-expanded={previewOpen}
                    onClick={() => setPreviewOpen((prev) => !prev)}
                  >
                    {previewOpen ? '미리보기 닫기' : '바로보기'}
                  </FileChip>
                </DownloadBar>
              )}

              {/* 바로보기 — 본문 아래 인라인 미리보기 (서버가 없어 예시 내용을 보여준다) */}
              {previewOpen && data.fileName && (
                <Preview role="region" aria-label={`${fileNoun} 미리보기`}>
                  <PreviewName>{data.fileName} 미리보기</PreviewName>
                  <PreviewBody>
                    {`「${data.title}」 ${fileNoun}의 미리보기입니다.\n실제 서비스에서는 서버에 저장된 원본 문서가 이 자리에 표시됩니다.`}
                  </PreviewBody>
                </Preview>
              )}

              <SectionTitle>{fileNoun} 소개</SectionTitle>
              <SectionBox>{data.body}</SectionBox>
            </>
          ) : (
            /* ── 표준형 ── */
            <>
              <Body>{data.body}</Body>

              {data.fileName && (
                <>
                  <FileBox>
                    <FileName>{data.fileName}</FileName>
                    <FileMeta>{data.fileSize}</FileMeta>
                    <Button
                      size="small"
                      variant="outline"
                      onClick={() => setPreviewOpen((prev) => !prev)}
                    >
                      {previewOpen ? '닫기' : '바로보기'}
                    </Button>
                    {/* 프로토타입 — 예시 파일을 실제로 내려받는다 */}
                    <Button
                      size="small"
                      variant="secondary"
                      onClick={() => downloadMockFile(data.fileName!)}
                    >
                      다운로드
                    </Button>
                  </FileBox>

                  {/* 바로보기 — 본문 아래 인라인 미리보기 (서버가 없어 예시 내용을 보여준다) */}
                  {previewOpen && (
                    <Preview role="region" aria-label="첨부파일 미리보기">
                      <PreviewName>{data.fileName} 미리보기</PreviewName>
                      <PreviewBody>
                        {`「${data.title}」 첨부 자료의 미리보기입니다.\n실제 서비스에서는 서버에 저장된 원본 문서가 이 자리에 표시됩니다.`}
                      </PreviewBody>
                    </Preview>
                  )}
                </>
              )}
            </>
          )}

          <Footer>
            <Button as={Link} to={listPath} size="large">
              목록 보기
            </Button>
          </Footer>
        </>
      )}
    </PageLayout>
  );
};

export default ContentDetailPage;
