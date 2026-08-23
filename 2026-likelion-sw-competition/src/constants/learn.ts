import { LEARN_TARGET_LABEL, PATH, toPath, type LearnTarget } from '@/routes/paths';

/**
 * 수행길 > 배움마당 대상별 AI 활동 레지스트리 (Figma PROG_002-01~06).
 *
 * 배움마당은 대상(6종) → 활동(1~3종) → 상세/단계 로 이어지는 3Depth 구조다.
 * 대상 허브(ProgLearnPage)의 활동 탭, 활동 화면 디스패처(ProgLearnActivityPage),
 * 홈·검색의 딥링크가 전부 이 표 하나를 읽는다. 활동이 늘면 여기만 고친다.
 */

export interface LearnActivity {
  /** URL 세그먼트 (`/prog/learn/univ/forum` → 'forum') */
  key: string;
  /** 활동 탭 라벨 */
  label: string;
  /** 허브 카드에 노출할 한 줄 설명 */
  desc: string;
  /** 대응 Figma 화면 ID — 디자인 대조용 */
  figma: string;
}

export const LEARN_ACTIVITIES: Record<LearnTarget, LearnActivity[]> = {
  elem: [
    {
      key: 'quiz',
      label: '반야와 퀴즈 대결',
      desc: 'SW·AI 상식을 퀴즈로 겨루고 결과를 기록으로 남깁니다.',
      figma: 'PROG_002-01a~e',
    },
  ],
  middle: [
    {
      key: 'mentor',
      label: 'AI 멘토와 대화',
      desc: '진로와 학습 고민을 AI 멘토와 대화로 풀어봅니다.',
      figma: 'PROG_002-02',
    },
  ],
  high: [
    {
      key: 'mentoring',
      label: 'AI 멘토링',
      desc: '관심 분야를 입력하면 학습 로드맵을 추천받습니다.',
      figma: 'PROG_002-03',
    },
    {
      key: 'portfolio',
      label: '포트폴리오',
      desc: '활동 산출물을 모아 진학용 포트폴리오로 정리합니다.',
      figma: 'PROG_002-03a/03b',
    },
  ],
  univ: [
    {
      key: 'forum',
      label: '토론 공간',
      desc: '토론 주제와 팀원 모집글을 자유롭게 나눕니다.',
      figma: 'PROG_002-04/04d/04e/04c',
    },
    {
      key: 'career',
      label: '취업 수기',
      desc: '선배들의 합격 수기와 준비 과정을 확인합니다.',
      figma: 'PROG_002-04a/04b',
    },
    {
      key: 'resume',
      label: '이력서 첨삭',
      desc: '이력서를 올리면 AI가 항목별 개선점을 제안합니다.',
      figma: 'PROG_002-04 (탭)',
    },
  ],
  teacher: [
    {
      key: 'ethics',
      label: 'AI 윤리교육',
      desc: '수업에 바로 쓰는 AI 윤리 교육 자료를 제공합니다.',
      figma: 'PROG_002-05/05a',
    },
    {
      key: 'prompt',
      label: '프롬프트 공유',
      desc: '교과별로 검증된 수업 프롬프트를 공유합니다.',
      figma: 'PROG_002-05b/05c',
    },
  ],
  parent: [
    {
      key: 'kiosk',
      label: '키오스크 연습',
      desc: '주문·발권 키오스크를 단계별로 연습합니다.',
      figma: 'PROG_002-06/06a~d',
    },
    {
      key: 'meditation',
      label: 'AI 명상',
      desc: '상황에 맞는 명상 가이드를 AI가 안내합니다.',
      figma: 'PROG_002-06e',
    },
  ],
};

/** `/prog/learn/univ/forum` 같은 활동 경로를 만든다 */
export const toActivityPath = (target: LearnTarget, activity: string) =>
  toPath(PATH.PROG.LEARN_ACTIVITY, { target, activity });

/** 대상 허브 경로 */
export const toTargetPath = (target: LearnTarget) => toPath(PATH.PROG.LEARN_TARGET, { target });

export const findActivity = (target: LearnTarget, activity: string) =>
  LEARN_ACTIVITIES[target].find((item) => item.key === activity);

/** 배너/문서에서 쓰는 "배움마당 · 초등학생" 형식 제목 */
export const learnTitle = (target: LearnTarget) => `배움마당 · ${LEARN_TARGET_LABEL[target]}`;
