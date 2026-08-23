import { useState } from 'react';
import styled from '@emotion/styled';
import Button from '@/components/common/Button';
import EmptyState from '@/components/common/EmptyState';
import FilterChips, { type FilterOption } from '@/components/common/FilterChips';
import SearchBar from '@/components/common/SearchBar';
import LearnShell from '@/pages/prog/learn/LearnShell';
import { HIGH_ROADMAP_FIELDS } from '@/mocks/fixtures/learn-basic';
import { useDemoStore } from '@/stores/useDemoStore';
import { useToast } from '@/stores/useToastStore';

/**
 * PROG_002-03 · 수행길 > 배움마당 고등 「AI 멘토링」 (Figma 41:26304).
 *
 * 관심 분야를 칩으로 고르거나 자유 입력하면 fixture 의 키워드 매칭으로
 * 분야를 찾아 단계별 학습 로드맵 카드를 추천한다.
 */

const FIELD_OPTIONS: FilterOption[] = HIGH_ROADMAP_FIELDS.map((field) => ({
  value: field.key,
  label: field.label,
}));

const Section = styled.section`
  margin-top: ${({ theme }) => theme.spacing.x8};
`;

const SectionTitle = styled.h3`
  ${({ theme }) => theme.typography.heading06};
  margin-bottom: ${({ theme }) => theme.spacing.x5};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Summary = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x2};
  margin-bottom: ${({ theme }) => theme.spacing.x6};
  padding: ${({ theme }) => theme.spacing.x6} ${({ theme }) => theme.spacing.x8};
  background-color: ${({ theme }) => theme.colors.primarySurface};
  border-radius: ${({ theme }) => theme.radius.xl};
`;

const SummaryTitle = styled.p`
  ${({ theme }) => theme.typography.heading07};
  color: ${({ theme }) => theme.colors.primary};
`;

const SummaryDesc = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const StepGrid = styled.ol`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.x5};

  ${({ theme }) => theme.media.laptop} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${({ theme }) => theme.media.mobile} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const StepCard = styled.li`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x3};
  height: 100%;
  padding: ${({ theme }) => theme.spacing.x6};
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.xl};
`;

const StepBadge = styled.span`
  ${({ theme }) => theme.typography.body03Semibold};
  align-self: flex-start;
  padding: ${({ theme }) => theme.spacing.x1} ${({ theme }) => theme.spacing.x3};
  background-color: ${({ theme }) => theme.colors.primaryBg};
  color: ${({ theme }) => theme.colors.primary};
  border-radius: ${({ theme }) => theme.radius.pill};
`;

const StepTitle = styled.p`
  ${({ theme }) => theme.typography.body01Semibold};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const StepDesc = styled.p`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const SaveRow = styled.div`
  display: flex;
  justify-content: center;
  margin-top: ${({ theme }) => theme.spacing.x8};
`;

const HighMentoringPage = () => {
  const [fieldKey, setFieldKey] = useState('');
  /** 자유 입력이 어떤 분야에도 걸리지 않았을 때의 안내 여부 */
  const [noMatch, setNoMatch] = useState(false);
  /** 현재 로드맵을 이미 포트폴리오에 담았는지 — 분야가 바뀌면 다시 담을 수 있다 */
  const [saved, setSaved] = useState(false);

  const addPortfolio = useDemoStore((state) => state.addPortfolio);
  const toast = useToast();

  const selectedField = HIGH_ROADMAP_FIELDS.find((field) => field.key === fieldKey);

  /** 추천받은 로드맵을 마이보리수 포트폴리오에 담는다 */
  const saveRoadmap = () => {
    if (!selectedField || saved) return;
    addPortfolio({
      title: `${selectedField.label} 학습 로드맵`,
      source: '수행길 · 배움마당',
      tag: 'AI 멘토링',
    });
    setSaved(true);
    toast('포트폴리오에 담았습니다', 'success');
  };

  /** 자유 입력 → 분야 키워드 매칭. 라벨 자체가 포함된 경우도 인정한다 */
  const handleSearch = (keyword: string) => {
    if (!keyword) return;
    const matched = HIGH_ROADMAP_FIELDS.find(
      (field) =>
        keyword.includes(field.label) || field.keywords.some((word) => keyword.includes(word)),
    );
    setFieldKey(matched?.key ?? '');
    setNoMatch(!matched);
    setSaved(false);
  };

  return (
    <LearnShell target="high" activity="mentoring">
      <SearchBar placeholder="멘토링 받고 싶은 내용을 입력해주세요" onSearch={handleSearch} />

      <Section>
        <FilterChips
          options={FIELD_OPTIONS}
          value={fieldKey}
          onChange={(value) => {
            setFieldKey(value);
            setNoMatch(false);
            setSaved(false);
          }}
          label="관심 분야 선택"
        />
      </Section>

      <Section>
        <SectionTitle>추천</SectionTitle>
        {selectedField ? (
          <>
            <Summary>
              <SummaryTitle>{selectedField.label} 학습 로드맵</SummaryTitle>
              <SummaryDesc>{selectedField.summary}</SummaryDesc>
            </Summary>
            <StepGrid>
              {selectedField.steps.map((step) => (
                <StepCard key={step.step}>
                  <StepBadge>{step.step}단계</StepBadge>
                  <StepTitle>{step.title}</StepTitle>
                  <StepDesc>{step.desc}</StepDesc>
                </StepCard>
              ))}
            </StepGrid>
            <SaveRow>
              <Button type="button" size="large" disabled={saved} onClick={saveRoadmap}>
                {saved ? '포트폴리오에 담김' : '포트폴리오에 담기'}
              </Button>
            </SaveRow>
          </>
        ) : noMatch ? (
          <EmptyState
            message="맞는 분야를 찾지 못했어요"
            hint="위의 관심 분야 칩에서 직접 골라보세요."
          />
        ) : (
          <EmptyState
            message="관심 분야를 선택하거나 입력해보세요"
            hint="선택한 분야에 맞는 단계별 학습 로드맵을 추천해드립니다."
          />
        )}
      </Section>
    </LearnShell>
  );
};

export default HighMentoringPage;
