import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import styled from '@emotion/styled';
import EmptyState from '@/components/common/EmptyState';
import Thumbnail from '@/components/common/Thumbnail';
import LearnShell from '@/pages/prog/learn/LearnShell';
import { HIGH_PORTFOLIOS } from '@/mocks/fixtures/learn-basic';
import { toActivityPath } from '@/constants/learn';
import { copyCurrentLink } from '@/utils/prototype';

/**
 * PROG_002-03b · 수행길 > 배움마당 고등 「포트폴리오」 상세 (Figma 41:26268).
 *
 * :itemId 로 fixture 를 조회하고, 없으면 EmptyState 를 보여준다.
 * 상단 「제목 + 작성자 + 등록일」, 본문 이미지, 조회수·공감·댓글 통계 순서는 Figma 를 따른다.
 */

const Head = styled.header`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x3};
  padding-bottom: ${({ theme }) => theme.spacing.x6};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
`;

const TitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x4};
`;

const BackLink = styled(Link)`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: ${({ theme }) => theme.radius.pill};
  background-color: ${({ theme }) => theme.colors.primaryBg};
  color: ${({ theme }) => theme.colors.primary};

  &:hover {
    background-color: ${({ theme }) => theme.colors.primaryLight};
  }
`;

const Title = styled.h3`
  ${({ theme }) => theme.typography.heading05};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const MetaRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.x4};
  flex-wrap: wrap;
`;

const Author = styled.p`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textTertiary};

  strong {
    ${({ theme }) => theme.typography.body02Semibold};
    margin-left: ${({ theme }) => theme.spacing.x2};
    color: ${({ theme }) => theme.colors.textPrimary};
  }
`;

const DateText = styled.p`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
`;

const Figure = styled.div`
  max-width: 36rem;
  margin-top: ${({ theme }) => theme.spacing.x8};
  overflow: hidden;
  border-radius: ${({ theme }) => theme.radius.lg};
`;

const Body = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  margin-top: ${({ theme }) => theme.spacing.x6};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const StatRow = styled.ul`
  display: flex;
  gap: ${({ theme }) => theme.spacing.x6};
  margin-top: ${({ theme }) => theme.spacing.x6};
  padding-top: ${({ theme }) => theme.spacing.x5};
  border-top: 1px solid ${({ theme }) => theme.colors.borderSubtle};
`;

const Stat = styled.li`
  ${({ theme }) => theme.typography.body02Regular};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x2};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

/** 공감·공유 버튼 — 테두리 알약 모양 (다른 상세 화면과 동일한 결) */
const PillButton = styled.button<{ $active?: boolean }>`
  ${({ theme }) => theme.typography.body02Semibold};
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x2};
  padding: ${({ theme }) => theme.spacing.x2} ${({ theme }) => theme.spacing.x4};
  border-radius: ${({ theme }) => theme.radius.pill};
  border: 1px solid
    ${({ theme, $active }) => ($active ? theme.colors.primary : theme.colors.borderSubtle)};
  color: ${({ theme, $active }) => ($active ? theme.colors.primary : theme.colors.textSecondary)};

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const HighPortfolioDetailPage = () => {
  const { itemId = '' } = useParams();
  const [liked, setLiked] = useState(false);
  const item = HIGH_PORTFOLIOS.find((portfolio) => String(portfolio.id) === itemId);
  const listPath = toActivityPath('high', 'portfolio');

  return (
    <LearnShell target="high" activity="portfolio">
      {!item ? (
        <EmptyState
          message="포트폴리오를 찾을 수 없습니다"
          hint="목록에서 다른 게시물을 선택해주세요."
        />
      ) : (
        <article>
          <Head>
            <TitleRow>
              <BackLink to={listPath} aria-label="포트폴리오 목록으로 돌아가기">
                ‹
              </BackLink>
              <Title>{item.title}</Title>
            </TitleRow>
            <MetaRow>
              <Author>
                작성자<strong>{item.author}</strong>
              </Author>
              <DateText>{item.date}</DateText>
            </MetaRow>
          </Head>

          <Figure>
            <Thumbnail src={item.thumbnailUrl} label={item.category} ratio="4 / 3" />
          </Figure>

          <Body>{item.body}</Body>

          <StatRow aria-label="게시물 통계">
            <Stat>조회수 {item.views}</Stat>
            <Stat>
              <PillButton type="button" $active={liked} onClick={() => setLiked((prev) => !prev)}>
                ♥ 공감 {item.likes + (liked ? 1 : 0)}
              </PillButton>
            </Stat>
            <Stat>
              <PillButton type="button" onClick={() => void copyCurrentLink('포트폴리오 링크')}>
                공유
              </PillButton>
            </Stat>
            <Stat>댓글 {item.comments}</Stat>
          </StatRow>
        </article>
      )}
    </LearnShell>
  );
};

export default HighPortfolioDetailPage;
