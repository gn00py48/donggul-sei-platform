import styled from '@emotion/styled';
import { Link } from 'react-router-dom';
import { transientProps } from '@/styles/transientProps';

export const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: ${({ theme }) => theme.zIndex.header};
  width: 100%;
  height: ${({ theme }) => theme.layout.headerHeight};
  background-color: ${({ theme }) => theme.colors.surface};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
`;

export const Inner = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x10};
  width: 100%;
  max-width: ${({ theme }) => theme.layout.contentWidth};
  height: 100%;
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.spacing.x6};

  ${({ theme }) => theme.media.laptop} {
    gap: ${({ theme }) => theme.spacing.x4};
    padding: 0 ${({ theme }) => theme.spacing.x4};
  }
`;

export const Logo = styled(Link)`
  display: flex;
  flex-shrink: 0;
  align-items: center;
`;

export const LogoImage = styled.img`
  width: 6.25rem; /* 100px — Figma navbar 로고 크기 */
  height: auto;
`;

export const Nav = styled.nav`
  flex: 1;

  ${({ theme }) => theme.media.laptop} {
    display: none;
  }
`;

export const MenuList = styled.ul`
  display: flex;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.x8};

  ${({ theme }) => theme.media.desktop} {
    gap: ${({ theme }) => theme.spacing.x5};
  }
`;

export const MenuItem = styled.li`
  position: relative;
`;

export const MenuLink = styled(Link, transientProps)<{ $active: boolean }>`
  ${({ theme }) => theme.typography.body01Semibold};
  display: inline-flex;
  align-items: center;
  height: ${({ theme }) => theme.layout.headerHeight};
  color: ${({ theme, $active }) => ($active ? theme.colors.primary : theme.colors.textPrimary)};
  white-space: nowrap;
  transition: color 0.15s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

export const Dropdown = styled.ul`
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  z-index: ${({ theme }) => theme.zIndex.dropdown};
  min-width: 10rem;
  padding: ${({ theme }) => theme.spacing.x2} 0;
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.lg};
  box-shadow: ${({ theme }) => theme.shadow.dropdown};
`;

export const DropdownLink = styled(Link, transientProps)<{ $active: boolean }>`
  ${({ theme }) => theme.typography.body02Regular};
  display: block;
  padding: ${({ theme }) => theme.spacing.x3} ${({ theme }) => theme.spacing.x5};
  color: ${({ theme, $active }) => ($active ? theme.colors.primary : theme.colors.textSecondary)};
  font-weight: ${({ $active }) => ($active ? 600 : 400)};
  white-space: nowrap;

  &:hover {
    background-color: ${({ theme }) => theme.colors.primaryBg};
    color: ${({ theme }) => theme.colors.primary};
  }
`;

export const Utils = styled.div`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x4};
  margin-left: auto;

  ${({ theme }) => theme.media.tablet} {
    display: none;
  }
`;

export const UtilLink = styled(Link)`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
  white-space: nowrap;

  &:hover {
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

export const UtilButton = styled.button`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
  white-space: nowrap;

  &:hover {
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

/* ── 모바일 ── */

export const MenuToggle = styled.button`
  display: none;
  flex-direction: column;
  gap: 0.3125rem;
  margin-left: auto;
  padding: ${({ theme }) => theme.spacing.x2};

  ${({ theme }) => theme.media.laptop} {
    display: flex;
  }

  span {
    display: block;
    width: 1.375rem;
    height: 2px;
    border-radius: 1px;
    background-color: ${({ theme }) => theme.colors.textPrimary};
  }
`;

export const Drawer = styled.div`
  position: fixed;
  top: ${({ theme }) => theme.layout.headerHeight};
  left: 0;
  right: 0;
  bottom: 0;
  z-index: ${({ theme }) => theme.zIndex.dropdown};
  overflow-y: auto;
  padding: ${({ theme }) => theme.spacing.x6};
  background-color: ${({ theme }) => theme.colors.surface};
`;

export const DrawerGroup = styled.div`
  padding: ${({ theme }) => theme.spacing.x4} 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
`;

export const DrawerTitle = styled(Link)`
  ${({ theme }) => theme.typography.heading08};
  display: block;
  margin-bottom: ${({ theme }) => theme.spacing.x3};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const DrawerLinks = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.x2} ${({ theme }) => theme.spacing.x4};
`;

export const DrawerLink = styled(Link)`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export const DrawerUtils = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.x4};
  padding: ${({ theme }) => theme.spacing.x6} 0;
`;
