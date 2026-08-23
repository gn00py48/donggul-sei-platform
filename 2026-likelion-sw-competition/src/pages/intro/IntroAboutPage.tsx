import PageLayout from '@/components/layout/PageLayout';
import * as S from './Intro.styled';

/** INTRO_001 · 인연길 > 가치확산 소개 */
const VALUES = [
  {
    label: '인재상',
    title: '융합혁신리더',
    desc: '이공계와 인문계 교육을 융합해 창의적으로 문제를 해결하는 역량을 기릅니다.',
  },
  {
    label: '인재상',
    title: '사회통합형 인재',
    desc: '누구나 디지털 기술을 활용할 수 있도록 SW 가치를 사회에 확산합니다.',
  },
  {
    label: '운영 기반',
    title: '산학협력 기반 교육·연구',
    desc: '산업체 연계와 사업화 지원으로 배움이 실제 성과로 이어지도록 돕습니다.',
  },
];

const IntroAboutPage = () => (
  <PageLayout
    title="가치확산 소개"
    description="동국대학교 SW·AI 가치확산 사업의 비전과 인재상을 소개합니다."
  >
    <S.Lead>안녕하십니까. 동국대학교 SW중심대학 사업단장 이강우입니다.</S.Lead>
    <S.Paragraph>
      SW교육원은 소프트웨어 가치 확산을 선도하는 대학을 목표로, 전교생을 대상으로 수준별
      융합소프트웨어 교육을 시행하고 있습니다. 창의적인 아이디어와 기술 개발을 통해 사회적 혁신을
      구체적으로 실현하며, 4차 산업혁명 시대에 필요한 융합혁신리더와 사회통합형 인재를 양성합니다.
    </S.Paragraph>

    <S.Divider />

    <S.BlockTitle>인재상과 운영 기반</S.BlockTitle>
    <S.CardGrid $columns={3}>
      {VALUES.map((value) => (
        <li key={value.title}>
          <S.Card>
            <S.CardIndex>{value.label}</S.CardIndex>
            <S.CardTitle>{value.title}</S.CardTitle>
            <S.CardDesc>{value.desc}</S.CardDesc>
          </S.Card>
        </li>
      ))}
    </S.CardGrid>
  </PageLayout>
);

export default IntroAboutPage;
