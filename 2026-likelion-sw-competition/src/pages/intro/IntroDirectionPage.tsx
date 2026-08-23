import PageLayout from '@/components/layout/PageLayout';
import * as S from './Intro.styled';

/** INTRO_002 · 인연길 > 추진 방향 */
const PRINCIPLES = [
  {
    index: '01',
    title: '이공계열 교육 강화',
    desc: '이공계열 SW 교육을 강화하고 취업률 93~95% 수준을 유지합니다.',
  },
  {
    index: '02',
    title: '이공계·인문계 융합',
    desc: '이공계와 인문계 교육을 융합한 교과 과정을 운영합니다.',
  },
  {
    index: '03',
    title: '산업체 연계·사업화 지원',
    desc: '올바른 융합교육을 바탕으로 산업체 연계와 사업화를 지원합니다.',
  },
];

const IntroDirectionPage = () => (
  <PageLayout title="추진 방향" description="SW·AI 가치확산이 지향하는 세 가지 운영 원칙입니다.">
    <S.BlockTitle>배움이 성과로 이어지는 세 가지 운영 원칙</S.BlockTitle>
    <S.CardGrid $columns={3}>
      {PRINCIPLES.map((principle) => (
        <li key={principle.index}>
          <S.Card>
            <S.CardIndex>{principle.index}</S.CardIndex>
            <S.CardTitle>{principle.title}</S.CardTitle>
            <S.CardDesc>{principle.desc}</S.CardDesc>
          </S.Card>
        </li>
      ))}
    </S.CardGrid>
  </PageLayout>
);

export default IntroDirectionPage;
