/**
 * PROG_002-06/06a~d · 수행길 > 배움마당 학부모 키오스크 연습
 * (Figma 41:24218 도입 · 41:24268 서비스 선택 · 41:24322 메뉴 담기 · 41:24377 잘못 누름 · 41:24430 결제 완료)
 *
 * 5개 화면을 한 페이지 상태머신으로 구현했다.
 * 단계: 난이도 선택 → 서비스 선택 → 메뉴 담기 → 결제하기 → 완료
 */
import { useState } from 'react';
import styled from '@emotion/styled';
import Button from '@/components/common/Button';
import LearnShell from '@/pages/prog/learn/LearnShell';
import {
  KIOSK_GOAL,
  KIOSK_LEVELS,
  KIOSK_MENUS,
  KIOSK_MESSAGES,
  KIOSK_SERVICES,
  KIOSK_STEPS,
  type KioskLevel,
} from '@/mocks/fixtures/learn-advanced';
import { useDemoStore } from '@/stores/useDemoStore';
import { useToast } from '@/stores/useToastStore';

/** 상태머신 단계. KIOSK_STEPS 라벨과 1:1 대응 */
type Step = 0 | 1 | 2 | 3 | 4;

const Heading = styled.h2`
  ${({ theme }) => theme.typography.heading06};
  margin-bottom: ${({ theme }) => theme.spacing.x8};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

/* ── 단계 표시 ── */

const StepBar = styled.ol`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.x2};
  margin-bottom: ${({ theme }) => theme.spacing.x8};
`;

const StepItem = styled.li<{ $state: 'done' | 'current' | 'todo' }>`
  ${({ theme }) => theme.typography.body02Semibold};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x2};
  padding: ${({ theme }) => theme.spacing.x2} ${({ theme }) => theme.spacing.x4};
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

/* ── 좌: 키오스크 목업 / 우: 가이드 ── */

const Split = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 24rem) minmax(0, 1fr);
  gap: ${({ theme }) => theme.spacing.x10};
  align-items: start;

  ${({ theme }) => theme.media.tablet} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Kiosk = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x4};
  padding: ${({ theme }) => theme.spacing.x6};
  background-color: ${({ theme }) => theme.colors.primarySurface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.xxl};
`;

const KioskHeader = styled.p`
  ${({ theme }) => theme.typography.body02Semibold};
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const KioskTitle = styled.p`
  ${({ theme }) => theme.typography.heading06};
  text-align: center;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const KioskSub = styled.p`
  ${({ theme }) => theme.typography.body02Regular};
  text-align: center;
  color: ${({ theme }) => theme.colors.textTertiary};
`;

const ServiceGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.x3};
`;

const ServiceButton = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x2};
  padding: ${({ theme }) => theme.spacing.x6} ${({ theme }) => theme.spacing.x3};
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
  text-align: center;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    background-color: ${({ theme }) => theme.colors.primaryBg};
  }
`;

const ServiceIcon = styled.span`
  font-size: 1.75rem;
  line-height: 1;
`;

const ServiceLabel = styled.span`
  ${({ theme }) => theme.typography.body01Semibold};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const ServiceDesc = styled.span`
  ${({ theme }) => theme.typography.body03Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
`;

const MenuGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.x3};
`;

const MenuButton = styled.button<{ $picked: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x1};
  padding: ${({ theme }) => theme.spacing.x4};
  background-color: ${({ theme, $picked }) =>
    $picked ? theme.colors.primaryBg : theme.colors.surface};
  border: 1px solid
    ${({ theme, $picked }) => ($picked ? theme.colors.primary : theme.colors.borderSubtle)};
  border-radius: ${({ theme }) => theme.radius.lg};

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const MenuName = styled.span`
  ${({ theme }) => theme.typography.body01Semibold};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const MenuPrice = styled.span`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

/** 장바구니·주문내역 공용 표 */
const BillBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x2};
  padding: ${({ theme }) => theme.spacing.x4};
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
`;

const BillTitle = styled.p`
  ${({ theme }) => theme.typography.body02Semibold};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const BillRow = styled.p`
  ${({ theme }) => theme.typography.body02Regular};
  display: flex;
  justify-content: space-between;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const BillTotal = styled.p`
  ${({ theme }) => theme.typography.body01Semibold};
  display: flex;
  justify-content: space-between;
  padding-top: ${({ theme }) => theme.spacing.x2};
  border-top: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  color: ${({ theme }) => theme.colors.textPrimary};

  strong {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const DoneMark = styled.p`
  ${({ theme }) => theme.typography.heading06};
  padding: ${({ theme }) => theme.spacing.x6} 0 ${({ theme }) => theme.spacing.x2};
  text-align: center;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

/* ── 우측 가이드 ── */

const Guide = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x6};
`;

const LevelLine = styled.p`
  ${({ theme }) => theme.typography.heading07};
  color: ${({ theme }) => theme.colors.textPrimary};

  strong {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

/** 목표 배너 (Figma 「목표 : 김밥과 라면 주문하기」) */
const GoalBanner = styled.p`
  ${({ theme }) => theme.typography.body01Semibold};
  padding: ${({ theme }) => theme.spacing.x5} ${({ theme }) => theme.spacing.x6};
  border: 1px solid ${({ theme }) => theme.colors.primary};
  border-radius: ${({ theme }) => theme.radius.lg};
  background-color: ${({ theme }) => theme.colors.primarySurface};
  color: ${({ theme }) => theme.colors.primary};
`;

/** 마스코트 말풍선 */
const Bubble = styled.p<{ $warn?: boolean }>`
  ${({ theme }) => theme.typography.body01Semibold};
  align-self: center;
  max-width: 24rem;
  padding: ${({ theme }) => theme.spacing.x5} ${({ theme }) => theme.spacing.x6};
  border-radius: ${({ theme }) => theme.radius.xxl};
  background-color: ${({ theme, $warn }) => ($warn ? theme.colors.warning : theme.colors.primary)};
  color: ${({ theme }) => theme.colors.textOnPrimary};
  text-align: center;
  white-space: pre-line;
`;

const Mascot = styled.p`
  align-self: center;
  font-size: 4rem;
  line-height: 1;
`;

/* ── 난이도 선택 (도입 화면) ── */

const LevelChips = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.x2};
`;

const LevelChip = styled.button<{ $active: boolean }>`
  ${({ theme }) => theme.typography.body02Semibold};
  padding: ${({ theme }) => theme.spacing.x2} ${({ theme }) => theme.spacing.x5};
  border-radius: ${({ theme }) => theme.radius.pill};
  border: 1px solid
    ${({ theme, $active }) => ($active ? theme.colors.primary : theme.colors.borderSubtle)};
  background-color: ${({ theme, $active }) =>
    $active ? theme.colors.primary : theme.colors.surface};
  color: ${({ theme, $active }) =>
    $active ? theme.colors.textOnPrimary : theme.colors.textSecondary};
`;

const LevelDesc = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  padding: ${({ theme }) => theme.spacing.x6};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
  color: ${({ theme }) => theme.colors.textSecondary};
  white-space: pre-line;
`;

const NavRow = styled.div<{ $center?: boolean }>`
  display: flex;
  justify-content: ${({ $center }) => ($center ? 'center' : 'flex-end')};
  gap: ${({ theme }) => theme.spacing.x3};
`;

const TARGET_MENUS = KIOSK_MENUS.filter((menu) => menu.target).map((menu) => menu.name);

const ParentKioskPage = () => {
  const [step, setStep] = useState<Step>(0);
  const [level, setLevel] = useState<KioskLevel>(KIOSK_LEVELS[1]); // Figma 도입 화면은 초급 선택 상태
  const [wrongService, setWrongService] = useState(false);
  const [cart, setCart] = useState<string[]>([]);
  /** 이번 연습을 이미 기록으로 저장했는지 — 중복 저장 방지 */
  const [saved, setSaved] = useState(false);

  const addPortfolio = useDemoStore((state) => state.addPortfolio);
  const toast = useToast();

  const cartMenus = KIOSK_MENUS.filter((menu) => cart.includes(menu.name));
  const total = cartMenus.reduce((sum, menu) => sum + menu.price, 0);
  const goalReady = TARGET_MENUS.every((name) => cart.includes(name));

  /** 현재 단계 연습 상태만 초기화 (다시 해보기). 결제 완료 화면에서는 주문을 처음부터 다시 한다 */
  const retry = () => {
    setWrongService(false);
    if (step === 2) setCart([]);
    if (step === 3) {
      setCart([]);
      setStep(1);
    }
  };

  const goPrev = () => {
    setWrongService(false);
    if (step === 2) setCart([]);
    setStep((prev) => Math.max(0, prev - 1) as Step);
  };

  const restart = () => {
    setStep(0);
    setWrongService(false);
    setCart([]);
    setSaved(false);
  };

  /** 연습 완료를 마이보리수 포트폴리오(학습기록)에 남긴다 */
  const saveRecord = () => {
    if (saved) return;
    addPortfolio({
      title: `키오스크 주문 연습 완료 (${level.label})`,
      source: '수행길 · 배움마당',
      tag: '학습기록',
    });
    setSaved(true);
    toast('기록에 저장했습니다', 'success');
  };

  /** 서비스 선택 — 주문하기만 정답, 나머지는 잘못 누름 안내 (Figma 41:24377) */
  const pickService = (correct?: boolean) => {
    if (correct) {
      setWrongService(false);
      setStep(2);
    } else {
      setWrongService(true);
    }
  };

  const toggleMenu = (name: string) => {
    setCart((prev) => (prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]));
  };

  /** 좌측 키오스크 목업 — 단계별로 화면이 바뀐다 */
  const renderKiosk = () => {
    if (step <= 1) {
      return (
        <>
          <KioskHeader>
            <span>SMART · STORE</span>
            <span>10:30 AM</span>
          </KioskHeader>
          <KioskTitle>환영합니다</KioskTitle>
          <KioskSub>원하시는 서비스를 선택해 주세요</KioskSub>
          <ServiceGrid>
            {KIOSK_SERVICES.map((service) => (
              <ServiceButton
                key={service.key}
                type="button"
                disabled={step === 0}
                onClick={() => pickService(service.correct)}
              >
                <ServiceIcon aria-hidden>{service.icon}</ServiceIcon>
                <ServiceLabel>{service.label}</ServiceLabel>
                <ServiceDesc>{service.desc}</ServiceDesc>
              </ServiceButton>
            ))}
          </ServiceGrid>
          <KioskSub>화면을 터치해 주세요</KioskSub>
        </>
      );
    }

    if (step === 2) {
      return (
        <>
          <KioskHeader>
            <span>SMART · STORE</span>
            <span>메뉴 선택</span>
          </KioskHeader>
          <MenuGrid>
            {KIOSK_MENUS.map((menu) => (
              <MenuButton
                key={menu.name}
                type="button"
                $picked={cart.includes(menu.name)}
                aria-pressed={cart.includes(menu.name)}
                onClick={() => toggleMenu(menu.name)}
              >
                <MenuName>{menu.name}</MenuName>
                <MenuPrice>{menu.price.toLocaleString()}원</MenuPrice>
              </MenuButton>
            ))}
          </MenuGrid>
          <BillBox>
            <BillTitle>장바구니</BillTitle>
            {cartMenus.length === 0 ? (
              <BillRow>담긴 메뉴가 없습니다</BillRow>
            ) : (
              cartMenus.map((menu) => (
                <BillRow key={menu.name}>
                  <span>{menu.name} 1개</span>
                  <span>{menu.price.toLocaleString()}원</span>
                </BillRow>
              ))
            )}
            <BillTotal>
              합계 <strong>{total.toLocaleString()}원</strong>
            </BillTotal>
          </BillBox>
          <Button type="button" size="large" fullWidth disabled={!goalReady} onClick={() => setStep(3)}>
            결제하기
          </Button>
        </>
      );
    }

    // 결제하기(3) · 완료(4) — 결제 완료 영수증 화면 (Figma 41:24430)
    return (
      <>
        <KioskHeader>
          <span>SMART · STORE</span>
          <span>10:32 AM</span>
        </KioskHeader>
        <DoneMark>✅ 결제가 완료되었습니다!</DoneMark>
        <KioskSub>이용해 주셔서 감사합니다.</KioskSub>
        <BillBox>
          <BillTitle>주문 내역 · 주문번호 202605260001</BillTitle>
          {cartMenus.map((menu) => (
            <BillRow key={menu.name}>
              <span>{menu.name} 1개</span>
              <span>{menu.price.toLocaleString()}원</span>
            </BillRow>
          ))}
          <BillTotal>
            결제 금액 <strong>{total.toLocaleString()}원</strong>
          </BillTotal>
        </BillBox>
        <KioskSub>영수증이 출력되었습니다. 영수증을 확인해 주세요.</KioskSub>
      </>
    );
  };

  /** 우측 가이드 — 단계별 목표·마스코트 대사·버튼 */
  const guideMessage =
    step === 1
      ? wrongService
        ? KIOSK_MESSAGES.serviceWrong
        : KIOSK_MESSAGES.service
      : step === 2
        ? goalReady
          ? KIOSK_MESSAGES.menuReady
          : KIOSK_MESSAGES.menu
        : KIOSK_MESSAGES.done;

  return (
    <LearnShell target="parent" activity="kiosk">
      <Heading>안심하고 연습하는 키오스크 사용법</Heading>

      <StepBar aria-label="연습 단계">
        {KIOSK_STEPS.map((label, index) => (
          <StepItem
            key={label}
            $state={index === step ? 'current' : index < step ? 'done' : 'todo'}
            aria-current={index === step ? 'step' : undefined}
          >
            {index + 1}. {label}
          </StepItem>
        ))}
      </StepBar>

      {step === 0 ? (
        <Split>
          <Guide>
            <Bubble>{KIOSK_MESSAGES.intro}</Bubble>
            <Mascot aria-hidden>🐘</Mascot>
          </Guide>
          <Guide>
            <LevelLine>난이도 선택</LevelLine>
            <LevelChips role="radiogroup" aria-label="난이도 선택">
              {KIOSK_LEVELS.map((option) => (
                <LevelChip
                  key={option.key}
                  type="button"
                  $active={option.key === level.key}
                  aria-pressed={option.key === level.key}
                  onClick={() => setLevel(option)}
                >
                  {option.label}
                </LevelChip>
              ))}
            </LevelChips>
            <LevelDesc>{level.desc}</LevelDesc>
            <NavRow>
              <Button type="button" size="large" onClick={() => setStep(1)}>
                주문 연습하기
              </Button>
            </NavRow>
          </Guide>
        </Split>
      ) : step === 4 ? (
        <Guide>
          <Bubble>{KIOSK_MESSAGES.done}</Bubble>
          <Mascot aria-hidden>🐘</Mascot>
          <DoneMark>연습 완료! {KIOSK_GOAL}를 해냈어요.</DoneMark>
          <NavRow $center>
            <Button type="button" variant="outline" size="large" onClick={restart}>
              다시 해보기
            </Button>
            <Button type="button" size="large" disabled={saved} onClick={saveRecord}>
              {saved ? '기록 저장 완료' : '기록 저장'}
            </Button>
          </NavRow>
        </Guide>
      ) : (
        <Split>
          <Kiosk aria-label="키오스크 연습 화면">{renderKiosk()}</Kiosk>
          <Guide>
            <LevelLine>
              <strong>{level.label}</strong> {step}단계
            </LevelLine>
            <GoalBanner>🚩 목표 : {KIOSK_GOAL}</GoalBanner>
            <Bubble $warn={step === 1 && wrongService}>{guideMessage}</Bubble>
            <Mascot aria-hidden>🐘</Mascot>
            <NavRow>
              <Button type="button" variant="outline" size="large" onClick={goPrev}>
                돌아가기
              </Button>
              <Button
                type="button"
                variant="outline"
                size="large"
                disabled={step === 1 ? !wrongService : step === 2 ? cart.length === 0 : false}
                onClick={retry}
              >
                다시 해보기
              </Button>
              {step === 3 && (
                <Button type="button" size="large" onClick={() => setStep(4)}>
                  다음 단계로
                </Button>
              )}
            </NavRow>
          </Guide>
        </Split>
      )}
    </LearnShell>
  );
};

export default ParentKioskPage;
