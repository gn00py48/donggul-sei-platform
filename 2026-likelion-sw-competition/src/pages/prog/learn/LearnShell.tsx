import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import styled from '@emotion/styled';
import PageLayout from '@/components/layout/PageLayout';
import { LEARN_ACTIVITIES, learnTitle, toActivityPath, toTargetPath } from '@/constants/learn';
import { LEARN_TARGETS, LEARN_TARGET_SHORT, type LearnTarget } from '@/routes/paths';
import { transientProps } from '@/styles/transientProps';

/**
 * 배움마당 공통 셸 (Figma PROG_002-01~06).
 *
 * 모든 배움마당 화면은 「배너 → 대상 선택(6종) → 활동 탭 → 본문」 구조를 공유한다.
 * 대상 허브(ProgLearnPage)와 대상별 활동 화면이 이 컴포넌트를 함께 쓴다.
 */

const TargetNav = styled.nav`
  display: flex;
  gap: ${({ theme }) => theme.spacing.x2};
  overflow-x: auto;
  padding-bottom: ${({ theme }) => theme.spacing.x2};

  &::-webkit-scrollbar {
    display: none;
  }
`;

const TargetLink = styled(Link, transientProps)<{ $active: boolean }>`
  ${({ theme }) => theme.typography.body01Semibold};
  white-space: nowrap;
  padding: ${({ theme }) => theme.spacing.x3} ${({ theme }) => theme.spacing.x6};
  border-radius: ${({ theme }) => theme.radius.pill};
  background-color: ${({ theme, $active }) =>
    $active ? theme.colors.primary : theme.colors.surfaceMuted};
  color: ${({ theme, $active }) => ($active ? theme.colors.textOnPrimary : theme.colors.textSecondary)};

  &:hover {
    background-color: ${({ theme, $active }) =>
      $active ? theme.colors.primaryHover : theme.colors.primaryBg};
    color: ${({ theme, $active }) => ($active ? theme.colors.textOnPrimary : theme.colors.primary)};
  }
`;

const ActivityTabs = styled.nav`
  display: flex;
  gap: ${({ theme }) => theme.spacing.x8};
  margin-top: ${({ theme }) => theme.spacing.x8};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  overflow-x: auto;

  &::-webkit-scrollbar {
    display: none;
  }
`;

const ActivityTab = styled(Link, transientProps)<{ $active: boolean }>`
  ${({ theme }) => theme.typography.heading08};
  position: relative;
  white-space: nowrap;
  padding: ${({ theme }) => theme.spacing.x4} ${({ theme }) => theme.spacing.x2};
  color: ${({ theme, $active }) => ($active ? theme.colors.primary : theme.colors.textTertiary)};

  &::after {
    content: '';
    position: absolute;
    inset-inline: 0;
    bottom: -1px;
    height: 2px;
    background-color: ${({ theme, $active }) => ($active ? theme.colors.primary : 'transparent')};
  }

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const Body = styled.div`
  margin-top: ${({ theme }) => theme.spacing.x10};
`;

interface Props {
  /** 현재 대상 */
  target: LearnTarget;
  /** 선택된 활동 key. 허브 화면에서는 넘기지 않는다 */
  activity?: string;
  description?: string;
  children: ReactNode;
}

const LearnShell = ({ target, activity, description, children }: Props) => {
  const activities = LEARN_ACTIVITIES[target];

  return (
    <PageLayout
      title={learnTitle(target)}
      description={description ?? '대상에 맞춘 SW·AI 학습 활동을 제공합니다.'}
    >
      <TargetNav aria-label="배움마당 대상 선택">
        {LEARN_TARGETS.map((key) => (
          <TargetLink
            key={key}
            to={toTargetPath(key)}
            $active={key === target}
            aria-current={key === target ? 'page' : undefined}
          >
            {LEARN_TARGET_SHORT[key]}
          </TargetLink>
        ))}
      </TargetNav>

      {activities.length > 0 && (
        <ActivityTabs aria-label="활동 선택">
          {activities.map((item) => (
            <ActivityTab
              key={item.key}
              to={toActivityPath(target, item.key)}
              $active={item.key === activity}
              aria-current={item.key === activity ? 'page' : undefined}
            >
              {item.label}
            </ActivityTab>
          ))}
        </ActivityTabs>
      )}

      <Body>{children}</Body>
    </PageLayout>
  );
};

export default LearnShell;
