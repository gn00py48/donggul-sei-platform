import { useState } from 'react';
import { Link } from 'react-router-dom';
import styled from '@emotion/styled';
import Button from '@/components/common/Button';
import SearchBar from '@/components/common/SearchBar';
import PageLayout from '@/components/layout/PageLayout';
import { PATH } from '@/routes/paths';

/** COMM_005 (121:22005) · 보리마당 > 자주 묻는 질문 — 분류는 Figma 탭(신청·접수/프로그램/수료·증명) 기준 */
const FAQS = [
  {
    category: '신청·접수',
    q: '프로그램은 어디서 신청하나요?',
    a: '인연신청 > 참여신청에서 모집 중인 프로그램을 확인하고 접수할 수 있습니다. 신청에는 로그인이 필요합니다.',
  },
  {
    category: '신청·접수',
    q: '신청 후 취소할 수 있나요?',
    a: '마이보리수 > 신청 내역에서 해당 건을 선택하면 취소할 수 있습니다. 단, 운영 시작 이후에는 취소가 제한됩니다.',
  },
  {
    category: '프로그램',
    q: '대상 구분은 어떻게 되나요?',
    a: '초등학생·중학생·고등학생·대학생·교원·학부모 6개 대상으로 나뉘며, 수행길 > 배움마당에서 대상별 프로그램을 확인할 수 있습니다.',
  },
  {
    category: '프로그램',
    q: '동아리는 누구나 가입할 수 있나요?',
    a: '재학생 우선이며, 잔여 인원이 있을 경우 지역 주민도 참여할 수 있습니다. 인연신청 > 동아리 신청에서 접수해 주세요.',
  },
  {
    category: '수료·증명',
    q: '수료 기준은 무엇인가요?',
    a: '전체 차시의 80% 이상 이수 시 수료로 인정됩니다. 이수 현황은 마이보리수 > 내 프로그램에서 확인할 수 있습니다.',
  },
  {
    category: '수료·증명',
    q: '수료증은 어디서 발급받나요?',
    a: '전 차시 이수 확인 후 영업일 기준 3일 이내에 마이보리수 > 수료 내역에서 발급됩니다.',
  },
  {
    category: '프로그램',
    q: '자료를 학교 수업에 사용해도 되나요?',
    a: '공동개발 교육콘텐츠는 비영리 교육 목적에 한해 자유롭게 활용하실 수 있습니다. 출처를 함께 표기해 주세요.',
  },
  {
    category: '신청·접수',
    q: '아이디나 비밀번호를 잊어버렸어요.',
    a: '로그인 화면의 아이디 찾기 · 비밀번호 찾기에서 본인 인증 후 확인할 수 있습니다.',
  },
];

const CATEGORIES = ['신청·접수', '프로그램', '수료·증명'];

/** Figma 는 검색창을 오른쪽 절반 폭으로 배치한다 */
const SearchArea = styled.div`
  display: flex;
  justify-content: flex-end;

  > form {
    max-width: 32rem;
  }
`;

/** 분류 탭(왼쪽) + 질문하기 버튼(오른쪽) 줄 */
const FilterRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.x6};
  margin-top: ${({ theme }) => theme.spacing.x6};
`;

const FilterTabs = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.x6};
`;

const FilterTab = styled.button<{ $active: boolean }>`
  ${({ theme }) => theme.typography.body01Semibold};
  position: relative;
  padding: ${({ theme }) => theme.spacing.x2} 0 ${({ theme }) => theme.spacing.x3};
  color: ${({ theme, $active }) => ($active ? theme.colors.primary : theme.colors.textPrimary)};

  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 3px;
    background-color: ${({ theme, $active }) => ($active ? theme.colors.primary : 'transparent')};
  }

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const Total = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  margin-top: ${({ theme }) => theme.spacing.x6};
  color: ${({ theme }) => theme.colors.textTertiary};
`;

const List = styled.ul`
  margin-top: ${({ theme }) => theme.spacing.x4};
  border-top: 2px solid ${({ theme }) => theme.colors.textPrimary};
`;

const Item = styled.li`
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
`;

const Question = styled.button`
  ${({ theme }) => theme.typography.body01Semibold};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x5};
  width: 100%;
  padding: ${({ theme }) => theme.spacing.x6} ${({ theme }) => theme.spacing.x2};
  color: ${({ theme }) => theme.colors.textPrimary};
  text-align: left;
`;

const QMark = styled.span`
  ${({ theme }) => theme.typography.heading07};
  flex-shrink: 0;
  color: ${({ theme }) => theme.colors.primary};
`;

const Category = styled.span`
  ${({ theme }) => theme.typography.body02Regular};
  flex-shrink: 0;
  margin-left: auto;
  color: ${({ theme }) => theme.colors.textTertiary};
`;

const Answer = styled.div`
  ${({ theme }) => theme.typography.body01Regular};
  padding: 0 ${({ theme }) => theme.spacing.x2} ${({ theme }) => theme.spacing.x6}
    ${({ theme }) => theme.spacing.x12};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const FaqPage = () => {
  const [category, setCategory] = useState('');
  const [keyword, setKeyword] = useState('');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = FAQS.filter(
    (faq) =>
      (!category || faq.category === category) &&
      (!keyword || faq.q.includes(keyword) || faq.a.includes(keyword)),
  );

  return (
    <PageLayout
      title="자주 묻는 질문을 모았습니다."
      description="찾는 답이 없다면 묻고답하기를 이용해주세요."
    >
      <SearchArea>
        <SearchBar
          onSearch={(value) => {
            setKeyword(value);
            setOpenIndex(null);
          }}
        />
      </SearchArea>

      <FilterRow>
        <FilterTabs role="tablist" aria-label="질문 분류">
          {['', ...CATEGORIES].map((value) => (
            <FilterTab
              key={value || '전체'}
              type="button"
              role="tab"
              aria-selected={category === value}
              $active={category === value}
              onClick={() => {
                setCategory(value);
                setOpenIndex(null);
              }}
            >
              {value || '전체'}
            </FilterTab>
          ))}
        </FilterTabs>

        {/* Figma 의 「질문하기」 — 묻고답하기 작성 화면으로 이동 */}
        <Button as={Link} to={PATH.COMM.QNA_WRITE} size="medium">
          질문하기
        </Button>
      </FilterRow>

      <Total>총 {faqs.length}개</Total>

      <List>
        {faqs.map((faq, index) => (
          <Item key={faq.q}>
            <Question
              type="button"
              aria-expanded={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <QMark aria-hidden>Q</QMark>
              {faq.q}
              <Category>{faq.category}</Category>
            </Question>
            {openIndex === index && <Answer>{faq.a}</Answer>}
          </Item>
        ))}
      </List>
    </PageLayout>
  );
};

export default FaqPage;
