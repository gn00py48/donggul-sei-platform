/**
 * PROG_002-04 (탭) · 수행길 > 배움마당 대학생 이력서 첨삭.
 *
 * Figma 에는 전용 활동 화면 없이 탭과 신청형 화면(41:24881 이력서/포트폴리오 첨삭)만 있어,
 * 그 화면의 골격(희망 직무 선택 + 첨삭 질문)을 따르되 파일 업로드 대신
 * 「이력서 텍스트 입력 → 규칙 기반 AI 첨삭 결과(항목별 개선 제안 카드)」 흐름으로 신규 설계했다.
 */
import { useState } from 'react';
import styled from '@emotion/styled';
import Badge, { type BadgeTone } from '@/components/common/Badge';
import Button from '@/components/common/Button';
import * as F from '@/components/common/Form/Form.styled';
import LearnShell from '@/pages/prog/learn/LearnShell';
import {
  RESUME_JOBS,
  reviewResume,
  type ResumeJob,
  type ResumeReviewResult,
  type ResumeSeverity,
} from '@/mocks/fixtures/learn-advanced';
import { useDemoStore } from '@/stores/useDemoStore';
import { useToast } from '@/stores/useToastStore';

const MIN_LENGTH = 30;
const MAX_LENGTH = 3000;

/** 심각도별 배지 색 매핑 */
const SEVERITY_TONE: Record<ResumeSeverity, BadgeTone> = {
  중요: 'warning',
  권장: 'primary',
  참고: 'neutral',
};

const Intro = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x2};
  margin-bottom: ${({ theme }) => theme.spacing.x8};
`;

const IntroTitle = styled.h2`
  ${({ theme }) => theme.typography.heading06};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const IntroDesc = styled.p`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
`;

const Panel = styled.div`
  padding: ${({ theme }) => theme.spacing.x10};
  background-color: ${({ theme }) => theme.colors.primarySurface};
  border-radius: ${({ theme }) => theme.radius.xxl};

  ${({ theme }) => theme.media.mobile} {
    padding: ${({ theme }) => theme.spacing.x6};
  }
`;

/** 폼 프리미티브(F.Field 등)를 담는 세로 배치 컨테이너 — 제출 없이 버튼으로 동작해 form 태그를 쓰지 않는다 */
const Fields = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x8};
`;

/* ── 첨삭 결과 ── */

const ResultSection = styled.section`
  margin-top: ${({ theme }) => theme.spacing.x10};
`;

const ScoreCard = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x8};
  padding: ${({ theme }) => theme.spacing.x8};
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.xl};
`;

const Score = styled.p`
  ${({ theme }) => theme.typography.heading03};
  color: ${({ theme }) => theme.colors.primary};
  white-space: nowrap;

  small {
    ${({ theme }) => theme.typography.body02Regular};
    color: ${({ theme }) => theme.colors.textTertiary};
  }
`;

const Summary = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const CardList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x4};
  margin-top: ${({ theme }) => theme.spacing.x6};
`;

/** 항목별 개선 제안 카드 */
const FeedbackCard = styled.li`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x2};
  padding: ${({ theme }) => theme.spacing.x6};
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.xl};
`;

const CardHead = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x3};
`;

const CardSection = styled.h4`
  ${({ theme }) => theme.typography.heading08};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Finding = styled.p`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const Suggestion = styled.p`
  ${({ theme }) => theme.typography.body02Regular};
  padding: ${({ theme }) => theme.spacing.x3} ${({ theme }) => theme.spacing.x4};
  background-color: ${({ theme }) => theme.colors.primaryBg};
  border-radius: ${({ theme }) => theme.radius.md};
  color: ${({ theme }) => theme.colors.primaryDark};
`;

const ResultActions = styled.div`
  display: flex;
  justify-content: center;
  margin-top: ${({ theme }) => theme.spacing.x8};
`;

const UnivResumePage = () => {
  const [job, setJob] = useState<ResumeJob>(RESUME_JOBS[0]);
  const [text, setText] = useState('');
  const [question, setQuestion] = useState('');
  const [result, setResult] = useState<ResumeReviewResult | null>(null);
  /** 이번 결과를 이미 포트폴리오에 담았는지 — 중복 저장 방지 */
  const [saved, setSaved] = useState(false);

  const addPortfolio = useDemoStore((state) => state.addPortfolio);
  const toast = useToast();

  const handleSubmit = () => {
    if (text.trim().length < MIN_LENGTH) return;
    setResult(reviewResume(text.trim(), job));
    setSaved(false);
  };

  /** 첨삭 결과를 마이보리수 포트폴리오에 담는다 */
  const saveToPortfolio = () => {
    if (!result || saved) return;
    addPortfolio({
      title: `이력서 첨삭 결과 ${result.score}점 · ${job}`,
      source: '수행길 · 배움마당',
      tag: '이력서 첨삭',
    });
    setSaved(true);
    toast('포트폴리오에 담았습니다', 'success');
  };

  return (
    <LearnShell target="univ" activity="resume">
      <Intro>
        <IntroTitle>이력서 / 포트폴리오 첨삭</IntroTitle>
        <IntroDesc>문서 내용을 붙여넣고 직무를 알려주시면, AI 멘토가 한 줄 한 줄 봐드려요</IntroDesc>
      </Intro>

      <Panel>
        <Fields>
          <F.Field>
            <F.Label htmlFor="resume-job">희망 직무</F.Label>
            <F.Select
              id="resume-job"
              value={job}
              onChange={(event) => setJob(event.target.value as ResumeJob)}
            >
              {RESUME_JOBS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </F.Select>
          </F.Field>

          <F.Field>
            <F.Label htmlFor="resume-text">
              이력서 내용<F.Required aria-hidden>*</F.Required>
            </F.Label>
            <F.Textarea
              id="resume-text"
              maxLength={MAX_LENGTH}
              placeholder="이력서·자기소개서 내용을 붙여넣어 주세요. (최소 30자)"
              value={text}
              onChange={(event) => setText(event.target.value)}
            />
            <F.Counter>
              {text.length} / {MAX_LENGTH}
            </F.Counter>
          </F.Field>

          <F.Field>
            <F.Label htmlFor="resume-question">첨삭 질문 (선택)</F.Label>
            <F.Input
              id="resume-question"
              placeholder="예) 프로젝트 경험을 어떻게 어필하면 좋을지 궁금해요."
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
            />
          </F.Field>

          <Button
            type="button"
            size="large"
            fullWidth
            disabled={text.trim().length < MIN_LENGTH}
            onClick={handleSubmit}
          >
            첨삭 신청하기
          </Button>
          {text.trim().length > 0 && text.trim().length < MIN_LENGTH && (
            <F.Hint>본문을 {MIN_LENGTH}자 이상 입력하면 첨삭을 시작할 수 있어요.</F.Hint>
          )}
        </Fields>
      </Panel>

      {result && (
        <ResultSection aria-label="AI 첨삭 결과">
          <ScoreCard>
            <Score>
              {result.score}
              <small> / 100점</small>
            </Score>
            <Summary>
              {result.summary}
              {question.trim() && ` 질문 주신 "${question.trim()}"은 아래 제안 카드에서 함께 확인해 보세요.`}
            </Summary>
          </ScoreCard>

          <CardList>
            {result.items.map((item) => (
              <FeedbackCard key={item.section}>
                <CardHead>
                  <Badge tone={SEVERITY_TONE[item.severity]}>{item.severity}</Badge>
                  <CardSection>{item.section}</CardSection>
                </CardHead>
                <Finding>{item.finding}</Finding>
                <Suggestion>제안 · {item.suggestion}</Suggestion>
              </FeedbackCard>
            ))}
          </CardList>

          <ResultActions>
            <Button type="button" size="large" disabled={saved} onClick={saveToPortfolio}>
              {saved ? '포트폴리오에 담김' : '포트폴리오에 담기'}
            </Button>
          </ResultActions>
        </ResultSection>
      )}
    </LearnShell>
  );
};

export default UnivResumePage;
