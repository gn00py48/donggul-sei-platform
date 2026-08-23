import styled from '@emotion/styled';
import { transientProps } from '@/styles/transientProps';
import { css, type Theme } from '@emotion/react';
import type { ButtonSize, ButtonVariant } from './Button';

const variantStyles = (theme: Theme) => ({
  primary: css`
    background-color: ${theme.colors.primary};
    color: ${theme.colors.textOnPrimary};

    &:hover:not(:disabled) {
      background-color: ${theme.colors.primaryHover};
    }

    &:active:not(:disabled) {
      background-color: ${theme.colors.primaryActive};
    }
  `,
  secondary: css`
    background-color: ${theme.colors.primaryBg};
    color: ${theme.colors.primary};

    &:hover:not(:disabled) {
      background-color: ${theme.colors.primaryLight};
    }
  `,
  outline: css`
    background-color: ${theme.colors.surface};
    color: ${theme.colors.textPrimary};
    border: 1px solid ${theme.colors.border};

    &:hover:not(:disabled) {
      border-color: ${theme.colors.borderStrong};
      background-color: ${theme.colors.background};
    }
  `,
});

const sizeStyles = {
  small: css`
    height: 2rem;
    padding: 0 0.75rem;
    font-size: 0.8125rem;
    border-radius: 0.375rem;
  `,
  medium: css`
    height: 2.5rem;
    padding: 0 1.25rem;
    font-size: 0.9375rem;
    border-radius: 0.5rem;
  `,
  large: css`
    height: 3rem;
    padding: 0 1.75rem;
    font-size: 1rem;
    border-radius: 0.625rem;
  `,
};

export const Button = styled('button', transientProps)<{
  $variant: ButtonVariant;
  $size: ButtonSize;
  $fullWidth?: boolean;
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: ${({ $fullWidth }) => ($fullWidth ? '100%' : 'auto')};
  font-weight: 600;
  white-space: nowrap;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease;

  &:disabled {
    cursor: not-allowed;
    background-color: ${({ theme }) => theme.colors.border};
    color: ${({ theme }) => theme.colors.textTertiary};
  }

  ${({ theme, $variant }) => variantStyles(theme)[$variant]}
  ${({ $size }) => sizeStyles[$size]}
`;
