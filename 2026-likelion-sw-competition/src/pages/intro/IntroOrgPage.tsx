import styled from '@emotion/styled';
import PageLayout from '@/components/layout/PageLayout';
import { useToast } from '@/stores/useToastStore';
import * as S from './Intro.styled';

/** INTRO_005 · 인연길 > 조직 및 담당자 */
const CENTERS = [
  {
    name: 'SW역량계발센터',
    role: '전공 SW 교육 주관, 교육 프로그램 개발·운영, 역량 관리 및 인증 체계 운영',
    contact: '02-2290-1391',
  },
  {
    name: '산학연구센터',
    role: '산업체 니즈 수집, 산학협력 교육과정 운영, R&D 프로젝트 수행, 창업·취업 지원',
    contact: '02-2290-1393',
  },
  {
    name: '융합교육센터',
    role: '융합 SW 교육 주관, 연계전공 과정 관리, 교과과정 모니터링',
    contact: '02-2290-1395',
  },
  {
    name: '기초교육센터',
    role: '입학 전 SW교육 운영, 기초 교과목 관리, SW가치확산 프로그램 운영',
    contact: '02-2290-1397',
  },
  {
    name: '행정팀',
    role: '지원사업 행정 수행, 인사행정, 재무행정',
    contact: '02-2290-1399',
  },
];

/** 역할 아래 담당자 연락처 한 줄 — 번호 옆 복사 버튼 */
const ContactRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x3};
  margin-top: ${({ theme }) => theme.spacing.x2};
`;

const ContactNumber = styled.span`
  ${({ theme }) => theme.typography.body02Semibold};
  color: ${({ theme }) => theme.colors.primary};
`;

const CopyButton = styled.button`
  ${({ theme }) => theme.typography.body03Regular};
  padding: 0.125rem ${({ theme }) => theme.spacing.x2};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.sm};
  color: ${({ theme }) => theme.colors.textSecondary};

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const IntroOrgPage = () => {
  const toast = useToast();

  /** 담당자 번호를 클립보드에 담는다 — 실제로 붙여넣기가 된다 */
  const copyContact = async (name: string, contact: string) => {
    try {
      await navigator.clipboard.writeText(contact);
      toast(`${name} 연락처를 복사했습니다`, 'success');
    } catch {
      toast('복사에 실패했습니다. 번호를 직접 선택해 주세요', 'warning');
    }
  };

  return (
    <PageLayout title="조직 및 담당자" description="SW교육원은 4개 센터와 행정팀으로 운영됩니다.">
      <S.BlockTitle>센터별 역할</S.BlockTitle>
      <S.DefList>
        {CENTERS.map((center) => (
          <S.DefRow key={center.name}>
            <S.DefTerm>{center.name}</S.DefTerm>
            <S.DefDesc>
              {center.role}
              <ContactRow>
                <ContactNumber>{center.contact}</ContactNumber>
                <CopyButton type="button" onClick={() => copyContact(center.name, center.contact)}>
                  복사
                </CopyButton>
              </ContactRow>
            </S.DefDesc>
          </S.DefRow>
        ))}
      </S.DefList>
    </PageLayout>
  );
};

export default IntroOrgPage;
