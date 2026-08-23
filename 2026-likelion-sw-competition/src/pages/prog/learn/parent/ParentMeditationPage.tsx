/**
 * PROG_002-06e · 수행길 > 배움마당 학부모 AI 명상 (Figma 41:27207)
 *
 * Figma 는 소개 랜딩 한 장이라 실제 세션 흐름은
 * 「소개 → 상황 선택 → 단계별 안내 + 타이머 → 완료」 4단계로 신규 설계했다.
 */
import { useEffect, useMemo, useState } from 'react';
import styled from '@emotion/styled';
import Button from '@/components/common/Button';
import LearnShell from '@/pages/prog/learn/LearnShell';
import {
  MEDITATION_FLOW,
  MEDITATION_SITUATIONS,
  type MeditationSituation,
  type MeditationStep,
} from '@/mocks/fixtures/learn-advanced';
import { useDemoStore } from '@/stores/useDemoStore';
import { useToast } from '@/stores/useToastStore';

type Phase = 'intro' | 'select' | 'session' | 'done';

/* ── 소개 (Figma 랜딩) ── */

const IntroWrap = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x6};
  padding: ${({ theme }) => theme.spacing.x10} 0;
  text-align: center;
`;

/** 랜딩 상단의 파란 구슬 */
const Orb = styled.div`
  width: 8rem;
  height: 8rem;
  border-radius: ${({ theme }) => theme.radius.pill};
  background: radial-gradient(
    circle at 35% 30%,
    ${({ theme }) => theme.colors.primaryLight} 0%,
    ${({ theme }) => theme.colors.primary} 55%,
    ${({ theme }) => theme.colors.primaryDark} 100%
  );
  box-shadow: ${({ theme }) => theme.shadow.raised};
`;

const IntroTitle = styled.h2`
  ${({ theme }) => theme.typography.heading03};
  color: ${({ theme }) => theme.colors.textPrimary};

  strong {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const IntroDesc = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
  white-space: pre-line;
`;

const FlowTitle = styled.h3`
  ${({ theme }) => theme.typography.heading05};
  margin-top: ${({ theme }) => theme.spacing.x12};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const FlowDesc = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
`;

const FlowGrid = styled.ul`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.x8};
  width: 100%;
  margin-top: ${({ theme }) => theme.spacing.x6};

  ${({ theme }) => theme.media.tablet} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const FlowCard = styled.li`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x3};
`;

const FlowMark = styled.span`
  ${({ theme }) => theme.typography.heading07};
  display: flex;
  align-items: center;
  justify-content: center;
  width: 4rem;
  height: 4rem;
  border-radius: ${({ theme }) => theme.radius.pill};
  border: 1px solid ${({ theme }) => theme.colors.primaryLight};
  background-color: ${({ theme }) => theme.colors.primarySurface};
  color: ${({ theme }) => theme.colors.primary};
`;

const FlowCardTitle = styled.p`
  ${({ theme }) => theme.typography.heading08};
  color: ${({ theme }) => theme.colors.primaryDark};
`;

const FlowCardDesc = styled.p`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
  white-space: pre-line;
`;

/* ── 상황 선택 ── */

const SelectTitle = styled.h2`
  ${({ theme }) => theme.typography.heading06};
  margin-bottom: ${({ theme }) => theme.spacing.x2};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const SelectDesc = styled.p`
  ${({ theme }) => theme.typography.body02Regular};
  margin-bottom: ${({ theme }) => theme.spacing.x8};
  color: ${({ theme }) => theme.colors.textTertiary};
`;

const SituationGrid = styled.ul`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.x6};

  ${({ theme }) => theme.media.mobile} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const SituationCard = styled.button`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x2};
  padding: ${({ theme }) => theme.spacing.x8};
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.xl};
  text-align: left;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    background-color: ${({ theme }) => theme.colors.primarySurface};
  }
`;

const SituationLabel = styled.span`
  ${({ theme }) => theme.typography.heading07};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const SituationDesc = styled.span`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

/* ── 세션 (단계별 안내 + 타이머) ── */

const SessionWrap = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x6};
  padding: ${({ theme }) => theme.spacing.x10} 0;
  text-align: center;
`;

const SessionSituation = styled.p`
  ${({ theme }) => theme.typography.body01Semibold};
  color: ${({ theme }) => theme.colors.primary};
`;

const StepDots = styled.ol`
  display: flex;
  gap: ${({ theme }) => theme.spacing.x2};
`;

const StepDot = styled.li<{ $state: 'done' | 'current' | 'todo' }>`
  ${({ theme }) => theme.typography.body03Semibold};
  padding: ${({ theme }) => theme.spacing.x1} ${({ theme }) => theme.spacing.x3};
  border-radius: ${({ theme }) => theme.radius.pill};
  background-color: ${({ theme, $state }) =>
    $state === 'current' ? theme.colors.primary : theme.colors.surfaceMuted};
  color: ${({ theme, $state }) =>
    $state === 'current'
      ? theme.colors.textOnPrimary
      : $state === 'done'
        ? theme.colors.primary
        : theme.colors.textTertiary};
`;

/** 남은 초를 크게 보여주는 타이머 원 */
const TimerCircle = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 11rem;
  height: 11rem;
  border-radius: ${({ theme }) => theme.radius.pill};
  background: radial-gradient(
    circle at 35% 30%,
    ${({ theme }) => theme.colors.primaryLight} 0%,
    ${({ theme }) => theme.colors.primary} 60%,
    ${({ theme }) => theme.colors.primaryDark} 100%
  );
  color: ${({ theme }) => theme.colors.textOnPrimary};
`;

const TimerSeconds = styled.p`
  ${({ theme }) => theme.typography.heading02};
`;

const TimerLabel = styled.p`
  ${({ theme }) => theme.typography.body01Semibold};
`;

const GuideText = styled.p`
  ${({ theme }) => theme.typography.heading07Regular};
  max-width: 32rem;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const ButtonRow = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.x3};
`;

const DoneTitle = styled.p`
  ${({ theme }) => theme.typography.heading05};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const DoneDesc = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

/**
 * 진행 중인 세션 상태. 단계 인덱스·남은 초·종료 여부가 항상 함께 움직여야 해서
 * 셋을 한 덩어리로 묶고 순수 함수로만 전이시킨다.
 * (따로 두면 남은 초가 0이 되는 순간을 effect 에서 감시하며 setState 해야 해서
 *  react-hooks/set-state-in-effect 에 걸린다)
 */
interface Session {
  stepIndex: number;
  remaining: number;
  finished: boolean;
}

const IDLE_SESSION: Session = { stepIndex: 0, remaining: 0, finished: false };

/** 다음 단계로 넘긴다. 마지막 단계였다면 세션을 끝낸다 */
const goNext = (prev: Session, steps: MeditationStep[]): Session => {
  const nextIndex = prev.stepIndex + 1;
  if (nextIndex > steps.length - 1) return { ...prev, remaining: 0, finished: true };
  return { stepIndex: nextIndex, remaining: steps[nextIndex]?.seconds ?? 0, finished: false };
};

/** 1초 경과. 남은 초가 있으면 줄이고, 다 됐으면 다음 단계로 */
const tick = (prev: Session, steps: MeditationStep[]): Session =>
  prev.remaining > 1 ? { ...prev, remaining: prev.remaining - 1 } : goNext(prev, steps);

const ParentMeditationPage = () => {
  const [phase, setPhase] = useState<Phase>('intro');
  const [situation, setSituation] = useState<MeditationSituation | null>(null);
  const [session, setSession] = useState<Session>(IDLE_SESSION);
  const [paused, setPaused] = useState(false);
  /** 이번 세션을 이미 기록으로 저장했는지 — 중복 저장 방지 */
  const [saved, setSaved] = useState(false);

  const addPortfolio = useDemoStore((state) => state.addPortfolio);
  const toast = useToast();

  // 타이머 effect 의 의존성이라 상황이 바뀔 때만 새 배열이 되도록 고정한다
  const steps = useMemo(() => situation?.steps ?? [], [situation]);
  const { stepIndex, remaining } = session;
  const step = steps[stepIndex];

  /** 세션이 끝나면 완료 화면으로 — phase 를 따로 바꾸지 않고 렌더 시점에 파생한다 */
  const view: Phase = phase === 'session' && session.finished ? 'done' : phase;

  /** 세션 시작 — 첫 단계 타이머를 건다 */
  const startSession = (picked: MeditationSituation) => {
    setSituation(picked);
    setSession({ stepIndex: 0, remaining: picked.steps[0]?.seconds ?? 0, finished: false });
    setPaused(false);
    setSaved(false);
    setPhase('session');
  };

  /** 마친 세션을 마이보리수 포트폴리오(학습기록)에 남긴다 */
  const saveRecord = () => {
    if (!situation || saved) return;
    addPortfolio({
      title: `AI 명상 · ${situation.label} 세션 완료`,
      source: '수행길 · 배움마당',
      tag: '학습기록',
    });
    setSaved(true);
    toast('기록에 저장했습니다', 'success');
  };

  // 1초마다 감소, 0이 되면 다음 단계로. 마지막 단계가 끝나면 완료 화면
  useEffect(() => {
    if (view !== 'session' || paused) return;

    const timer = window.setInterval(() => {
      setSession((prev) => tick(prev, steps));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [view, paused, steps]);

  const skipStep = () => setSession((prev) => goNext(prev, steps));

  const quit = () => {
    setPhase('select');
    setSituation(null);
    setSession(IDLE_SESSION);
  };

  return (
    <LearnShell target="parent" activity="meditation">
      {view === 'intro' && (
        <IntroWrap>
          <Orb aria-hidden />
          <IntroTitle>
            당신의 숨결을 읽는
            <br />
            <strong>AI 명상</strong>, 숨
          </IntroTitle>
          <IntroDesc>
            {
              '음성 톤과 응답 패턴을 분석해 지금 당신에게 필요한 호흡과 문장을\n실시간으로 만들어냅니다. 매번 다른, 오직 당신만을 위한 명상.'
            }
          </IntroDesc>

          <FlowTitle>세 번의 숨으로 완성되는 세션</FlowTitle>
          <FlowDesc>복잡한 설정 없이, 대화하듯 시작하면 AI가 나머지를 맞춰갑니다.</FlowDesc>
          <FlowGrid>
            {MEDITATION_FLOW.map((card) => (
              <FlowCard key={card.title}>
                <FlowMark aria-hidden>{card.mark}</FlowMark>
                <FlowCardTitle>{card.title}</FlowCardTitle>
                <FlowCardDesc>{card.desc}</FlowCardDesc>
              </FlowCard>
            ))}
          </FlowGrid>

          <Button type="button" size="large" onClick={() => setPhase('select')}>
            시작하기
          </Button>
        </IntroWrap>
      )}

      {view === 'select' && (
        <>
          <SelectTitle>지금 어떤 순간인가요?</SelectTitle>
          <SelectDesc>상황을 고르면 그에 맞는 호흡과 안내 문장으로 세션을 시작합니다.</SelectDesc>
          <SituationGrid>
            {MEDITATION_SITUATIONS.map((item) => (
              <li key={item.key}>
                <SituationCard type="button" onClick={() => startSession(item)}>
                  <SituationLabel>{item.label}</SituationLabel>
                  <SituationDesc>{item.desc}</SituationDesc>
                </SituationCard>
              </li>
            ))}
          </SituationGrid>
        </>
      )}

      {view === 'session' && situation && step && (
        <SessionWrap>
          <SessionSituation>{situation.label} 명상</SessionSituation>

          <StepDots aria-label="명상 단계">
            {steps.map((item, index) => (
              <StepDot
                key={`${item.label}-${index}`}
                $state={index === stepIndex ? 'current' : index < stepIndex ? 'done' : 'todo'}
                aria-current={index === stepIndex ? 'step' : undefined}
              >
                {item.label}
              </StepDot>
            ))}
          </StepDots>

          <TimerCircle role="timer" aria-live="polite">
            <TimerSeconds>{remaining}</TimerSeconds>
            <TimerLabel>{step.label}</TimerLabel>
          </TimerCircle>

          <GuideText>{step.guide}</GuideText>

          <ButtonRow>
            <Button type="button" variant="outline" size="medium" onClick={quit}>
              그만하기
            </Button>
            <Button
              type="button"
              variant="outline"
              size="medium"
              onClick={() => setPaused((prev) => !prev)}
            >
              {paused ? '이어하기' : '잠시 멈춤'}
            </Button>
            <Button type="button" size="medium" onClick={skipStep}>
              다음 단계
            </Button>
          </ButtonRow>
        </SessionWrap>
      )}

      {view === 'done' && (
        <SessionWrap>
          <Orb aria-hidden />
          <DoneTitle>오늘의 명상을 마쳤어요</DoneTitle>
          <DoneDesc>
            {situation ? `「${situation.label}」 세션을 끝까지 함께했어요. ` : ''}
            호흡이 한결 잔잔해졌다면, 그 느낌을 잠시 기억해 주세요.
          </DoneDesc>
          <ButtonRow>
            <Button type="button" variant="outline" size="large" onClick={quit}>
              다른 상황 고르기
            </Button>
            <Button type="button" variant="outline" size="large" disabled={saved} onClick={saveRecord}>
              {saved ? '기록 저장 완료' : '기록 저장'}
            </Button>
            <Button type="button" size="large" onClick={() => situation && startSession(situation)}>
              한 번 더 하기
            </Button>
          </ButtonRow>
        </SessionWrap>
      )}
    </LearnShell>
  );
};

export default ParentMeditationPage;
