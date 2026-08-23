import type { ReactNode } from 'react';
import styled from '@emotion/styled';
import { css, type Theme } from '@emotion/react';

export type BadgeTone = 'primary' | 'neutral' | 'success' | 'warning' | 'accent';

const toneStyles = (theme: Theme) => ({
  primary: css`
    background-color: ${theme.colors.primary};
    color: ${theme.colors.textOnPrimary};
  `,
  neutral: css`
    background-color: ${theme.colors.primaryBg};
    color: ${theme.colors.primaryDark};
  `,
  success: css`
    background-color: #e7f6ee;
    color: ${theme.colors.success};
  `,
  warning: css`
    background-color: #fdf1de;
    color: ${theme.colors.warning};
  `,
  accent: css`
    background-color: ${theme.colors.accentBadge};
    color: ${theme.colors.accentText};
  `,
});

const Root = styled.span<{ $tone: BadgeTone }>`
  ${({ theme }) => theme.typography.body03Semibold};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.25rem 0.625rem;
  border-radius: ${({ theme }) => theme.radius.pill};
  white-space: nowrap;

  ${({ theme, $tone }) => toneStyles(theme)[$tone]}
`;

interface BadgeProps {
  tone?: BadgeTone;
  children: ReactNode;
}

const Badge = ({ tone = 'neutral', children }: BadgeProps) => <Root $tone={tone}>{children}</Root>;

export default Badge;
