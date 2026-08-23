import styled from '@emotion/styled';
import { Link } from 'react-router-dom';

export const Toolbar = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.x6};
  margin: ${({ theme }) => theme.spacing.x8} 0 ${({ theme }) => theme.spacing.x5};
`;

export const Total = styled.p`
  ${({ theme }) => theme.typography.heading08};
  color: ${({ theme }) => theme.colors.textPrimary};
  white-space: nowrap;
`;

export const Grid = styled.ul<{ $columns?: number }>`
  display: grid;
  grid-template-columns: repeat(${({ $columns }) => $columns ?? 3}, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.x6};

  ${({ theme }) => theme.media.laptop} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${({ theme }) => theme.media.mobile} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

/** 필터 칩 아래 카드 그리드 — 칩과의 간격을 함께 정의 */
export const CardGrid = styled(Grid)`
  margin-top: ${({ theme }) => theme.spacing.x6};
`;

/* ── 자료집 카드 (Figma 성과 자료집 · RSLT_004) ── */

export const FileGrid = styled(Grid)`
  margin-top: ${({ theme }) => theme.spacing.x4};
`;

export const FileCard = styled(Link)`
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.xl};
  box-shadow: ${({ theme }) => theme.shadow.card};
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadow.raised};
  }
`;

export const FileCardBody = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x1};
  padding: ${({ theme }) => theme.spacing.x5};
`;

export const FileCardLabel = styled.span`
  ${({ theme }) => theme.typography.body03Semibold};
  color: ${({ theme }) => theme.colors.primary};
`;

export const FileCardTitle = styled.p`
  ${({ theme }) => theme.typography.body01Semibold};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const FileCardMeta = styled.span`
  ${({ theme }) => theme.typography.body03Regular};
  margin-top: auto;
  color: ${({ theme }) => theme.colors.textTertiary};
`;
