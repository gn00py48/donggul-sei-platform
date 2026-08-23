import styled from '@emotion/styled';

/** 신청서 · 회원가입 · 문의하기 · 게시글 작성이 공유하는 폼 프리미티브 */

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x8};
  max-width: 46rem;
`;

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x2};
`;

export const Label = styled.label`
  ${({ theme }) => theme.typography.body01Semibold};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const Required = styled.span`
  margin-left: 0.25rem;
  color: ${({ theme }) => theme.colors.error};
`;

export const Hint = styled.p`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
`;

export const ErrorText = styled.p`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.error};
`;

const control = `
  width: 100%;
  border-radius: 0.5rem;
  transition: border-color 0.15s ease;
`;

export const Input = styled.input<{ $invalid?: boolean }>`
  ${control}
  ${({ theme }) => theme.typography.body01Regular};
  height: 3.25rem;
  padding: 0 ${({ theme }) => theme.spacing.x4};
  border: 1px solid
    ${({ theme, $invalid }) => ($invalid ? theme.colors.error : theme.colors.borderSubtle)};
  background-color: ${({ theme }) => theme.colors.surface};

  &::placeholder {
    color: ${({ theme }) => theme.colors.textTertiary};
  }

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
  }

  &:disabled {
    background-color: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.textDisabled};
  }
`;

export const Textarea = styled.textarea<{ $invalid?: boolean }>`
  ${control}
  ${({ theme }) => theme.typography.body01Regular};
  min-height: 12rem;
  padding: ${({ theme }) => theme.spacing.x4};
  border: 1px solid
    ${({ theme, $invalid }) => ($invalid ? theme.colors.error : theme.colors.borderSubtle)};
  background-color: ${({ theme }) => theme.colors.surface};
  resize: vertical;

  &::placeholder {
    color: ${({ theme }) => theme.colors.textTertiary};
  }

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

export const Select = styled.select<{ $invalid?: boolean }>`
  ${control}
  ${({ theme }) => theme.typography.body01Regular};
  height: 3.25rem;
  padding: 0 ${({ theme }) => theme.spacing.x4};
  border: 1px solid
    ${({ theme, $invalid }) => ($invalid ? theme.colors.error : theme.colors.borderSubtle)};
  background-color: ${({ theme }) => theme.colors.surface};

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

export const CheckLabel = styled.label`
  ${({ theme }) => theme.typography.body01Regular};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x2};
  color: ${({ theme }) => theme.colors.textSecondary};
  cursor: pointer;
`;

export const Checkbox = styled.input`
  width: 1.125rem;
  height: 1.125rem;
  accent-color: ${({ theme }) => theme.colors.primary};
  cursor: pointer;
`;

export const Counter = styled.span`
  ${({ theme }) => theme.typography.body03Regular};
  align-self: flex-end;
  color: ${({ theme }) => theme.colors.textTertiary};
`;

export const Actions = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.x3};
  margin-top: ${({ theme }) => theme.spacing.x4};
`;

/** 로그인이 필요한 화면에서 쓰는 안내 박스 */
export const InfoBox = styled.div`
  ${({ theme }) => theme.typography.body02Regular};
  padding: ${({ theme }) => theme.spacing.x4} ${({ theme }) => theme.spacing.x5};
  background-color: ${({ theme }) => theme.colors.primarySurface};
  border-radius: ${({ theme }) => theme.radius.md};
  color: ${({ theme }) => theme.colors.textSecondary};
`;
