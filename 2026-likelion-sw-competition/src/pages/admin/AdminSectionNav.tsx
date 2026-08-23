import { useLocation } from 'react-router-dom';
import { ADMIN_SECTIONS } from '@/constants/admin';
import * as S from './Admin.styled';

/** 운영관리 영역 이동 (대시보드 · 프로그램 · 승인 · 문의답변 · 등록) */
const AdminSectionNav = () => {
  const { pathname } = useLocation();

  return (
    <S.SectionNav aria-label="운영관리 메뉴">
      {ADMIN_SECTIONS.map((section) => (
        <S.SectionLink
          key={section.path}
          to={section.path}
          $active={
            section.path === '/admin' ? pathname === '/admin' : pathname.startsWith(section.path)
          }
        >
          {section.label}
        </S.SectionLink>
      ))}
    </S.SectionNav>
  );
};

export default AdminSectionNav;
