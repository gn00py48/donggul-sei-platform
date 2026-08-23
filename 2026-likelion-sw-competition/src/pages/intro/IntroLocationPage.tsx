import styled from '@emotion/styled';
import Button from '@/components/common/Button';
import PageLayout from '@/components/layout/PageLayout';
import { useToast } from '@/stores/useToastStore';
import * as S from './Intro.styled';

/** INTRO_006 · 인연길 > 오시는 길 */
const ADDRESS = '04620 서울특별시 중구 필동로 1길 30 동국대학교 정보문화관 P306호 SW교육원';

/** 외부 지도에서 위치 확인 — 새 탭으로 열리는 실제 링크 */
const MAP_URL = 'https://map.naver.com/p/search/동국대학교 정보문화관';

const TRANSPORT = [
  {
    term: '지하철',
    desc: '3호선 동대입구역 6번 출구 이용   |   3·4호선 충무로역 1번 출구 이용',
  },
  {
    term: '버스',
    desc: `장충동(동국대 입구) : 지선 7212, 간선 144·301·420·407
대한극장 앞 : 지선 7011, 간선 104·105·140·463·421·507·604`,
  },
  {
    term: '자가용',
    desc: `분당방면 : 한남대교 → 남산국립극장 400m 전방 → 동국대 정문
강남방면 : 동호대교 → 장충체육관 앞에서 좌회전 300m → 동국대 정문
용산방면 : 남산 2호터널 통과 후 좌회전 100m → 동국대 정문
동대문방면 : 장충사거리 200m 전방 → 동국대 정문`,
  },
];

/** 주소 아래 「주소 복사 · 지도 보기」 버튼 행 */
const ActionRow = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.x3};
  margin-top: ${({ theme }) => theme.spacing.x4};
`;

const IntroLocationPage = () => {
  const toast = useToast();

  /** 주소 문자열을 클립보드에 담는다 — 실제로 붙여넣기가 된다 */
  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(ADDRESS);
      toast('주소를 복사했습니다', 'success');
    } catch {
      toast('복사에 실패했습니다. 주소를 직접 선택해 주세요', 'warning');
    }
  };

  return (
    <PageLayout title="오시는 길" description="동국대학교 SW교육원 위치와 교통편을 안내합니다.">
      <S.NoticeBox style={{ marginTop: 0 }}>
        <S.NoticeTitle>{ADDRESS}</S.NoticeTitle>
        <S.NoticeDesc>TEL 02-2290-1399 · E-mail swai@dongguk.edu</S.NoticeDesc>
        <ActionRow>
          <Button size="small" variant="outline" onClick={copyAddress}>
            주소 복사
          </Button>
          <Button
            as="a"
            size="small"
            variant="outline"
            {...{ href: MAP_URL, target: '_blank', rel: 'noreferrer' }}
          >
            지도에서 보기 ↗
          </Button>
        </ActionRow>
      </S.NoticeBox>

      <S.Divider />

      <S.BlockTitle>교통편</S.BlockTitle>
      <S.DefList>
        {TRANSPORT.map((item) => (
          <S.DefRow key={item.term}>
            <S.DefTerm>{item.term}</S.DefTerm>
            <S.DefDesc>{item.desc}</S.DefDesc>
          </S.DefRow>
        ))}
      </S.DefList>
    </PageLayout>
  );
};

export default IntroLocationPage;
