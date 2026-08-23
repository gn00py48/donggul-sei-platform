import { FOOTER_LINKS, FOOTER_SUPPORT_LINKS, SITE_INFO } from '@/constants/menu';
import * as S from './Footer.styled';

const Footer = () => {
  return (
    <S.Footer>
      <S.Inner>
        <S.Brand>
          <S.BrandName>{SITE_INFO.name}</S.BrandName>
          <S.BrandDesc>{SITE_INFO.description}</S.BrandDesc>
        </S.Brand>

        <nav aria-label="바로가기">
          <S.ColumnTitle>바로가기</S.ColumnTitle>
          <S.LinkList>
            {FOOTER_LINKS.map((link) => (
              <li key={link.path}>
                <S.LinkItem to={link.path}>{link.label}</S.LinkItem>
              </li>
            ))}
          </S.LinkList>
        </nav>

        <nav aria-label="고객지원">
          <S.ColumnTitle>고객지원</S.ColumnTitle>
          <S.LinkList>
            {FOOTER_SUPPORT_LINKS.map((link) => (
              <li key={link.path}>
                <S.LinkItem to={link.path}>{link.label}</S.LinkItem>
              </li>
            ))}
          </S.LinkList>
        </nav>
      </S.Inner>

      <S.Bottom>
        <S.Address>
          {SITE_INFO.address}
          <br />
          TEL : {SITE_INFO.tel} · E-mail : {SITE_INFO.email}
        </S.Address>
        <S.Copyright>{SITE_INFO.copyright}</S.Copyright>
      </S.Bottom>
    </S.Footer>
  );
};

export default Footer;
