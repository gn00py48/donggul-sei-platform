import styled from '@emotion/styled';

/** 인연길 6개 화면이 공유하는 정적 콘텐츠 블록 */

export const Lead = styled.p`
  ${({ theme }) => theme.typography.heading05};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const Paragraph = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  margin-top: ${({ theme }) => theme.spacing.x5};
  color: ${({ theme }) => theme.colors.textSecondary};
  white-space: pre-line;
`;

export const Divider = styled.hr`
  margin: ${({ theme }) => theme.spacing.x12} 0;
  border: 0;
  border-top: 1px solid ${({ theme }) => theme.colors.borderSubtle};
`;

export const BlockTitle = styled.h2`
  ${({ theme }) => theme.typography.heading04};
  margin-bottom: ${({ theme }) => theme.spacing.x8};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const CardGrid = styled.ul<{ $columns: number }>`
  display: grid;
  grid-template-columns: repeat(${({ $columns }) => $columns}, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.x6};
`;

export const Card = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x3};
  height: 100%;
  padding: ${({ theme }) => theme.spacing.x9};
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.xl};
`;

export const CardIndex = styled.span`
  ${({ theme }) => theme.typography.body02Semibold};
  color: ${({ theme }) => theme.colors.primary};
`;

export const CardTitle = styled.p`
  ${({ theme }) => theme.typography.heading06};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const CardDesc = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

/** 조직·오시는 길에서 쓰는 라벨 + 내용 목록 */
export const DefList = styled.dl`
  border-top: 2px solid ${({ theme }) => theme.colors.textPrimary};
`;

export const DefRow = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.x8};
  padding: ${({ theme }) => theme.spacing.x6} ${({ theme }) => theme.spacing.x4};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
`;

export const DefTerm = styled.dt`
  ${({ theme }) => theme.typography.heading08};
  flex-shrink: 0;
  width: 12rem;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const DefDesc = styled.dd`
  ${({ theme }) => theme.typography.body01Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
  white-space: pre-line;
`;

/** 지역사회·기관 협력 같은 보조 안내 박스 */
export const NoticeBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x3};
  margin-top: ${({ theme }) => theme.spacing.x10};
  padding: ${({ theme }) => theme.spacing.x9};
  background-color: ${({ theme }) => theme.colors.primarySurface};
  border-radius: ${({ theme }) => theme.radius.xl};
`;

export const NoticeTitle = styled.p`
  ${({ theme }) => theme.typography.heading06};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const NoticeDesc = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
`;
