import ContentCard from '@/components/common/ContentCard';
import { PHOTOS } from '@/constants/images';
import { PATH } from '@/routes/paths';
import * as S from '../HomePage.styled';

/** 홈 > 연화마당 이야기 — 행사스케치·카드뉴스·숏폼·보리이야기 최신 4건 */
const STORIES = [
  {
    category: '행사스케치',
    title: '2026 성과공유회 현장',
    date: '2026.05.22',
    to: `${PATH.CONT.SKETCH}/1`,
    thumbnail: PHOTOS.hackathon,
  },
  {
    category: '카드뉴스',
    title: '한눈에 보는 AI 윤리',
    date: '2026.05.10',
    to: `${PATH.CONT.CARDNEWS}/2`,
  },
  {
    category: '숏폼',
    title: '60초 코딩 상식 #12',
    date: '2026.05.02',
    to: `${PATH.CONT.SHORTFORM}/1`,
  },
  {
    category: '보리이야기',
    title: '멘토가 전하는 첫 수업',
    date: '2026.04.20',
    to: PATH.COMM.STORY,
    thumbnail: PHOTOS.mentoring,
  },
];

const StorySection = () => (
  <S.Section>
    <S.Inner>
      <S.SectionHead>
        <S.SectionTitle>연화마당 이야기</S.SectionTitle>
        <S.MoreLink to={PATH.CONT.SKETCH}>더보기 →</S.MoreLink>
      </S.SectionHead>

      <S.CardGrid $columns={4}>
        {STORIES.map((story) => (
          <li key={story.title}>
            <ContentCard
              to={story.to}
              title={story.title}
              category={story.category}
              date={story.date}
              thumbnailUrl={story.thumbnail}
            />
          </li>
        ))}
      </S.CardGrid>
    </S.Inner>
  </S.Section>
);

export default StorySection;
