import styled from '@emotion/styled';

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.x2};
  padding: ${({ theme }) => theme.spacing.x24} 0;
  text-align: center;
`;

const Message = styled.p`
  ${({ theme }) => theme.typography.heading08};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const Hint = styled.p`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
`;

interface EmptyStateProps {
  message: string;
  hint?: string;
}

/** 목록 비어 있음 / 검색 결과 없음 공통 표시 */
const EmptyState = ({ message, hint }: EmptyStateProps) => (
  <Wrapper>
    <Message>{message}</Message>
    {hint && <Hint>{hint}</Hint>}
  </Wrapper>
);

export default EmptyState;
