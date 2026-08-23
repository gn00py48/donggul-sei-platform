import styled from '@emotion/styled';
import { Link } from 'react-router-dom';

export const Footer = styled.footer`
  width: 100%;
  padding: ${({ theme }) => theme.spacing.x12} 0;
  background-color: ${({ theme }) => theme.colors.backgroundGray};
`;

export const Inner = styled.div`
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr;
  gap: ${({ theme }) => theme.spacing.x10};
  width: 100%;
  max-width: ${({ theme }) => theme.layout.contentWidth};
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.spacing.x6};

  ${({ theme }) => theme.media.tablet} {
    grid-template-columns: minmax(0, 1fr);
    gap: ${({ theme }) => theme.spacing.x8};
    padding: 0 ${({ theme }) => theme.spacing.x4};
  }
`;

export const Brand = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x3};
`;

export const BrandName = styled.p`
  ${({ theme }) => theme.typography.heading07};
  color: ${({ theme }) => theme.colors.primary};
`;

export const BrandDesc = styled.p`
  ${({ theme }) => theme.typography.body02Regular};
  max-width: 24rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export const ColumnTitle = styled.p`
  ${({ theme }) => theme.typography.body01Semibold};
  margin-bottom: ${({ theme }) => theme.spacing.x4};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const LinkList = styled.ul`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.x2} ${({ theme }) => theme.spacing.x4};
`;

export const LinkItem = styled(Link)`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textSecondary};

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

export const Bottom = styled.div`
  width: 100%;
  max-width: ${({ theme }) => theme.layout.contentWidth};
  margin: ${({ theme }) => theme.spacing.x10} auto 0;
  padding: ${({ theme }) => theme.spacing.x6} ${({ theme }) => theme.spacing.x6} 0;
  border-top: 1px solid ${({ theme }) => theme.colors.borderSubtle};
`;

export const Address = styled.p`
  ${({ theme }) => theme.typography.body03Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export const Copyright = styled.p`
  ${({ theme }) => theme.typography.body03Regular};
  margin-top: ${({ theme }) => theme.spacing.x2};
  color: ${({ theme }) => theme.colors.textTertiary};
`;
