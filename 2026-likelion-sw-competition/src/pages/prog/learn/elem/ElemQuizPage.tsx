import { useState } from 'react';
import styled from '@emotion/styled';
import Button from '@/components/common/Button';
import RequireAuth from '@/components/common/RequireAuth';
import LearnShell from '@/pages/prog/learn/LearnShell';
import {
  ELEM_QUIZ_QUESTIONS,
  ELEM_QUIZ_RESULTS,
  type QuizQuestion,
} from '@/mocks/fixtures/learn-basic';
import { useDemoStore } from '@/stores/useDemoStore';
import { useToast } from '@/stores/useToastStore';

/**
 * PROG_002-01a~e · 수행길 > 배움마당 초등 퀴즈 「반야와 퀴즈 대결」
 * (진입 41:26108 · 문제 41:26136 · 정답 41:26168 · 오답 41:26203 · 결과 41:26238).
 *
 * Figma 5개 화면을 한 페이지 안의 상태머신으로 구현한다.
 *   intro → question → (정답/오답 피드백) → … → result
 * 로그인 없이 풀 수 있고, 기록 저장 영역만 RequireAuth 로 감싼다.
 */

type Phase = 'intro' | 'question' | 'result';

/** 문항당 배점 — 5문제 × 20점 = 100점 만점 */
const POINT_PER_QUESTION = 100 / ELEM_QUIZ_QUESTIONS.length;

/* ── 진입·결과 공용 퀴즈 보드 ─────────────────────────────────────────── */

const Board = styled.section`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => theme.spacing.x16} ${({ theme }) => theme.spacing.x10};
  border-radius: ${({ theme }) => theme.radius.xxl};
  background:
    radial-gradient(110% 130% at 0% 100%, rgba(255, 255, 255, 0.4) 0%, transparent 60%),
    linear-gradient(
      120deg,
      ${({ theme }) => theme.colors.primaryBg} 0%,
      ${({ theme }) => theme.colors.accentSurface} 100%
    );
`;

const BoardInner = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x6};
  width: 100%;
  max-width: 36rem;
  padding: ${({ theme }) => theme.spacing.x12} ${({ theme }) => theme.spacing.x10};
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.radius.xxl};
  box-shadow: ${({ theme }) => theme.shadow.raised};
  text-align: center;
`;

const BoardBadge = styled.span`
  ${({ theme }) => theme.typography.heading07};
  padding: ${({ theme }) => theme.spacing.x2} ${({ theme }) => theme.spacing.x6};
  background-color: ${({ theme }) => theme.colors.primaryDarker};
  color: ${({ theme }) => theme.colors.textOnPrimary};
  border-radius: ${({ theme }) => theme.radius.pill};
`;

const BoardDesc = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const Score = styled.p`
  ${({ theme }) => theme.typography.heading03};
  color: ${({ theme }) => theme.colors.primary};
`;

const ResultMessage = styled.p`
  ${({ theme }) => theme.typography.heading07};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

/* ── 문제 화면 (어두운 패널) ──────────────────────────────────────────── */

const QuestionPanel = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x6};
  padding: ${({ theme }) => theme.spacing.x10};
  border-radius: ${({ theme }) => theme.radius.xxl};
  background-color: ${({ theme }) => theme.colors.primaryDarker};
`;

const Progress = styled.p`
  ${({ theme }) => theme.typography.body02Semibold};
  color: ${({ theme }) => theme.colors.textOnPrimary};
  opacity: 0.8;
`;

const QuestionText = styled.h3`
  ${({ theme }) => theme.typography.heading07};
  color: ${({ theme }) => theme.colors.textOnPrimary};
`;

const OptionList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x4};
`;

type OptionState = 'idle' | 'correct' | 'wrong';

const OptionButton = styled.button<{ $state: OptionState }>`
  ${({ theme }) => theme.typography.body01Semibold};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.x4};
  width: 100%;
  padding: ${({ theme }) => theme.spacing.x4} ${({ theme }) => theme.spacing.x5};
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid
    ${({ theme, $state }) =>
      $state === 'correct'
        ? theme.colors.success
        : $state === 'wrong'
          ? theme.colors.error
          : theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.md};
  color: ${({ theme, $state }) =>
    $state === 'correct'
      ? theme.colors.success
      : $state === 'wrong'
        ? theme.colors.error
        : theme.colors.textPrimary};
  text-align: left;

  &:hover:not(:disabled) {
    border-color: ${({ theme }) => theme.colors.primary};
  }

  &:disabled {
    cursor: default;
  }
`;

const Explanation = styled.p`
  ${({ theme }) => theme.typography.body02Regular};
  padding: ${({ theme }) => theme.spacing.x4} ${({ theme }) => theme.spacing.x5};
  background-color: rgba(255, 255, 255, 0.12);
  border-radius: ${({ theme }) => theme.radius.md};
  color: ${({ theme }) => theme.colors.textOnPrimary};
`;

const PanelFooter = styled.div`
  display: flex;
  justify-content: flex-end;
`;

/* ── 결과 화면 기록 저장 안내 ─────────────────────────────────────────── */

const SaveSection = styled.section`
  margin-top: ${({ theme }) => theme.spacing.x10};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.xl};
`;

const SavedNote = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  padding: ${({ theme }) => theme.spacing.x8};
  color: ${({ theme }) => theme.colors.textSecondary};
  text-align: center;
`;

/** 저장 전 안내 문구 + 「기록 저장」 버튼 묶음 */
const SavePrompt = styled.div`
  ${({ theme }) => theme.typography.body01Regular};
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x4};
  padding: ${({ theme }) => theme.spacing.x8};
  color: ${({ theme }) => theme.colors.textSecondary};
  text-align: center;
`;

/** 보기 상태 아이콘 (정답 ✓ / 오답 ✗) */
const OptionMark = ({ state }: { state: OptionState }) =>
  state === 'idle' ? null : (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.8" />
      {state === 'correct' ? (
        <path
          d="m8 12.5 2.5 2.5L16 9.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="m9 9 6 6M15 9l-6 6"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      )}
    </svg>
  );

const ElemQuizPage = () => {
  const [phase, setPhase] = useState<Phase>('intro');
  const [index, setIndex] = useState(0);
  /** 현재 문제에서 고른 보기. null 이면 아직 선택 전 */
  const [selected, setSelected] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  /** 이번 결과를 이미 기록으로 저장했는지 — 중복 저장 방지 */
  const [saved, setSaved] = useState(false);

  const addPortfolio = useDemoStore((state) => state.addPortfolio);
  const toast = useToast();

  // 목록이 비는 일은 없지만 noUncheckedIndexedAccess 대응으로 안전하게 꺼낸다
  const current: QuizQuestion | undefined = ELEM_QUIZ_QUESTIONS[index];
  const total = ELEM_QUIZ_QUESTIONS.length;
  const score = Math.round(correctCount * POINT_PER_QUESTION);
  const resultMessage =
    ELEM_QUIZ_RESULTS.find((tier) => score >= tier.min)?.message ?? '수고했어요!';

  const start = () => {
    setPhase('question');
    setIndex(0);
    setSelected(null);
    setCorrectCount(0);
    setSaved(false);
  };

  /** 퀴즈 점수를 마이보리수 포트폴리오(학습기록)에 남긴다 */
  const saveRecord = () => {
    if (saved) return;
    addPortfolio({
      title: `SW·AI 퀴즈 ${score}점`,
      source: '수행길 · 배움마당',
      tag: '학습기록',
    });
    setSaved(true);
    toast('기록에 저장했습니다', 'success');
  };

  const choose = (optionIndex: number) => {
    if (!current || selected !== null) return; // 채점 후 재선택 방지
    setSelected(optionIndex);
    if (optionIndex === current.answerIndex) setCorrectCount((prev) => prev + 1);
  };

  const next = () => {
    if (index + 1 >= total) {
      setPhase('result');
      return;
    }
    setIndex((prev) => prev + 1);
    setSelected(null);
  };

  /** 채점 후 보기 표시 상태: 정답 보기는 초록, 내가 고른 오답은 빨강 */
  const optionState = (optionIndex: number): OptionState => {
    if (!current || selected === null) return 'idle';
    if (optionIndex === current.answerIndex) return 'correct';
    if (optionIndex === selected) return 'wrong';
    return 'idle';
  };

  return (
    <LearnShell target="elem" activity="quiz">
      {phase === 'intro' && (
        <Board>
          <BoardInner>
            <BoardBadge>신나는 SW·AI 퀴즈!</BoardBadge>
            <BoardDesc>
              반야와 함께 SW·AI 상식 퀴즈 {total}문제를 풀어봐요. 로그인 없이 누구나 도전할 수
              있어요!
            </BoardDesc>
            <Button size="large" onClick={start}>
              시작하기
            </Button>
          </BoardInner>
        </Board>
      )}

      {phase === 'question' && current && (
        <QuestionPanel aria-live="polite">
          <Progress>
            문제 {index + 1} / {total}
          </Progress>
          <QuestionText>
            문제 {index + 1}. {current.question}
          </QuestionText>
          <OptionList>
            {current.options.map((option, optionIndex) => {
              const state = optionState(optionIndex);
              return (
                <li key={option}>
                  <OptionButton
                    type="button"
                    $state={state}
                    disabled={selected !== null}
                    onClick={() => choose(optionIndex)}
                  >
                    {option}
                    <OptionMark state={state} />
                  </OptionButton>
                </li>
              );
            })}
          </OptionList>
          {selected !== null && (
            <>
              <Explanation>
                {selected === current.answerIndex ? '정답이에요! ' : '아쉬워요. '}
                {current.explanation}
              </Explanation>
              <PanelFooter>
                <Button size="medium" onClick={next}>
                  {index + 1 >= total ? '결과 보기' : '다음'}
                </Button>
              </PanelFooter>
            </>
          )}
        </QuestionPanel>
      )}

      {phase === 'result' && (
        <>
          <Board>
            <BoardInner>
              <BoardBadge>신나는 SW·AI 퀴즈!</BoardBadge>
              <Score>{score}점</Score>
              <ResultMessage>{resultMessage}</ResultMessage>
              <BoardDesc>
                {total}문제 중 {correctCount}문제를 맞혔어요.
              </BoardDesc>
              <Button size="large" onClick={start}>
                다시하기
              </Button>
            </BoardInner>
          </Board>

          {/* 퀴즈 자체는 비로그인 허용, 기록 저장만 로그인이 필요하다 */}
          <SaveSection aria-label="퀴즈 기록 저장">
            <RequireAuth>
              {saved ? (
                <SavedNote>퀴즈 결과가 마이보리수 &gt; 나의 포트폴리오에 저장되었습니다.</SavedNote>
              ) : (
                <SavePrompt>
                  오늘의 점수를 나의 학습기록으로 남겨보세요.
                  <Button size="medium" onClick={saveRecord}>
                    기록 저장
                  </Button>
                </SavePrompt>
              )}
            </RequireAuth>
          </SaveSection>
        </>
      )}
    </LearnShell>
  );
};

export default ElemQuizPage;
