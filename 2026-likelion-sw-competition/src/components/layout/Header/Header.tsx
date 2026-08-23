import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import logoSrc from '@/assets/logos/yeonhwamadang.svg';
import { MAIN_MENUS, SITE_INFO } from '@/constants/menu';
import { PATH } from '@/routes/paths';
import { useAuthStore } from '@/stores/useAuthStore';
import * as S from './Header.styled';

const Header = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  /** 모바일 메뉴에서 링크를 누르면 닫는다 */
  const closeDrawer = () => setDrawerOpen(false);

  const handleLogout = () => {
    logout();
    setDrawerOpen(false);
    navigate(PATH.HOME);
  };

  return (
    <S.Header onMouseLeave={() => setOpenKey(null)}>
      <S.Inner>
        <S.Logo to={PATH.HOME} aria-label={`${SITE_INFO.name} 홈`}>
          <S.LogoImage src={logoSrc} alt={SITE_INFO.name} />
        </S.Logo>

        <S.Nav aria-label="주요 메뉴">
          <S.MenuList>
            {MAIN_MENUS.map((menu) => {
              const isActive = pathname.startsWith(`/${menu.key}`);
              const isOpen = openKey === menu.key;

              return (
                <S.MenuItem
                  key={menu.key}
                  onMouseEnter={() => setOpenKey(menu.key)}
                  onFocus={() => setOpenKey(menu.key)}
                >
                  <S.MenuLink
                    to={menu.path}
                    $active={isActive}
                    aria-expanded={isOpen}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {menu.label}
                  </S.MenuLink>

                  {isOpen && (
                    <S.Dropdown>
                      {menu.children.map((sub) => (
                        <li key={sub.path}>
                          <S.DropdownLink
                            to={sub.path}
                            $active={pathname === sub.path}
                            onClick={() => setOpenKey(null)}
                          >
                            {sub.label}
                          </S.DropdownLink>
                        </li>
                      ))}
                    </S.Dropdown>
                  )}
                </S.MenuItem>
              );
            })}
          </S.MenuList>
        </S.Nav>

        <S.Utils>
          {user ? (
            <>
              <S.UtilLink to={PATH.MYPG.PROGRAM}>{user.name}님</S.UtilLink>
              <S.UtilButton type="button" onClick={handleLogout}>
                로그아웃
              </S.UtilButton>
            </>
          ) : (
            <>
              <S.UtilLink to={PATH.AUTH.LOGIN}>로그인</S.UtilLink>
              <S.UtilLink to={PATH.AUTH.SIGNUP}>회원가입</S.UtilLink>
            </>
          )}
        </S.Utils>

        <S.MenuToggle
          type="button"
          aria-label="전체 메뉴"
          aria-expanded={drawerOpen}
          onClick={() => setDrawerOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </S.MenuToggle>
      </S.Inner>

      {drawerOpen && (
        <S.Drawer>
          {MAIN_MENUS.map((menu) => (
            <S.DrawerGroup key={menu.key}>
              <S.DrawerTitle to={menu.path} onClick={closeDrawer}>
                {menu.label}
              </S.DrawerTitle>
              <S.DrawerLinks>
                {menu.children.map((sub) => (
                  <li key={sub.path}>
                    <S.DrawerLink to={sub.path} onClick={closeDrawer}>
                      {sub.label}
                    </S.DrawerLink>
                  </li>
                ))}
              </S.DrawerLinks>
            </S.DrawerGroup>
          ))}

          <S.DrawerUtils>
            {user ? (
              <>
                <S.UtilLink to={PATH.MYPG.PROGRAM} onClick={closeDrawer}>
                  {user.name}님
                </S.UtilLink>
                <S.UtilButton type="button" onClick={handleLogout}>
                  로그아웃
                </S.UtilButton>
              </>
            ) : (
              <>
                <S.UtilLink to={PATH.AUTH.LOGIN} onClick={closeDrawer}>
                  로그인
                </S.UtilLink>
                <S.UtilLink to={PATH.AUTH.SIGNUP} onClick={closeDrawer}>
                  회원가입
                </S.UtilLink>
              </>
            )}
          </S.DrawerUtils>
        </S.Drawer>
      )}
    </S.Header>
  );
};

export default Header;
