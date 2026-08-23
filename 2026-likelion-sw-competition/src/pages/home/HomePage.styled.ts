import styled from '@emotion/styled';
import { Link } from 'react-router-dom';

/** 홈 전 섹션이 공유하는 1344px 컨테이너 */
export const Section = styled.section<{ $muted?: boolean }>`
  width: 100%;
  padding: ${({ theme }) => theme.spacing.x20} 0;
  background-color: ${({ theme, $muted }) =>
    $muted ? theme.colors.background : theme.colors.surface};

  ${({ theme }) => theme.media.tablet} {
    padding: ${({ theme }) => theme.spacing.x12} 0;
  }
`;

export const Inner = styled.div`
  width: 100%;
  max-width: ${({ theme }) => theme.layout.contentWidth};
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.spacing.x6};

  ${({ theme }) => theme.media.tablet} {
    padding: 0 ${({ theme }) => theme.spacing.x4};
  }
`;

export const SectionHead = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.x6};
  margin-bottom: ${({ theme }) => theme.spacing.x8};

  ${({ theme }) => theme.media.tablet} {
    flex-direction: column;
    align-items: flex-start;
    gap: ${({ theme }) => theme.spacing.x3};
  }
`;

export const SectionTitle = styled.h2`
  ${({ theme }) => theme.typography.heading02};
  color: ${({ theme }) => theme.colors.textPrimary};

  ${({ theme }) => theme.media.tablet} {
    ${({ theme }) => theme.typography.heading04};
  }
`;

export const SectionDesc = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  margin-top: ${({ theme }) => theme.spacing.x3};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export const MoreLink = styled(Link)`
  ${({ theme }) => theme.typography.body01Semibold};
  flex-shrink: 0;
  color: ${({ theme }) => theme.colors.primary};

  &:hover {
    text-decoration: underline;
  }
`;

export const CardGrid = styled.ul<{ $columns: number }>`
  display: grid;
  grid-template-columns: repeat(${({ $columns }) => $columns}, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.x6};

  ${({ theme }) => theme.media.laptop} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${({ theme }) => theme.media.mobile} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const InfoCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x3};
  height: 100%;
  padding: ${({ theme }) => theme.spacing.x9};
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.xl};
`;

export const InfoCardLink = InfoCard.withComponent(Link);

export const InfoLabel = styled.span`
  ${({ theme }) => theme.typography.body02Semibold};
  color: ${({ theme }) => theme.colors.primary};
`;

export const InfoTitle = styled.p`
  ${({ theme }) => theme.typography.heading06};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const InfoDesc = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
`;
