import styled from '@emotion/styled';
import { Link } from 'react-router-dom';

/**
 * 회원 화면 공통 스타일.
 * Figma AUTH_* 는 카드 패널이 아니라 페이지 배너 + 중앙 정렬 폼 구조라
 * PageLayout 아래에서 쓰는 좁은 폼 영역을 제공한다.
 */

export const FormArea = styled.div`
  width: 100%;
  max-width: 36rem;
  margin: ${({ theme }) => theme.spacing.x10} auto 0;
`;

/** 입력 + 인증 요청 버튼을 한 줄에 놓는 행 (Figma 41:25560 휴대전화 번호) */
export const FieldRow = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.x3};

  > input {
    flex: 1;
    min-width: 0;
  }
`;

/** 비밀번호 찾기 등 보조 링크 — Figma 는 비밀번호 입력 아래 오른쪽 정렬 */
export const LinksRight = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: ${({ theme }) => theme.spacing.x5};
  margin-top: ${({ theme }) => theme.spacing.x3};
`;

export const TextLink = styled(Link)`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textSecondary};

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

/** 「아직 회원이 아니신가요?」 — 가운데 밑줄 링크 (Figma 41:25545 하단) */
export const CenterLink = styled(Link)`
  ${({ theme }) => theme.typography.body01Regular};
  display: block;
  margin-top: ${({ theme }) => theme.spacing.x8};
  color: ${({ theme }) => theme.colors.textSecondary};
  text-align: center;
  text-decoration: underline;
  text-underline-offset: 0.25rem;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

/* ── 아이디 찾기 결과 단계 (Figma 41:25600) ── */

export const ResultTitle = styled.h2`
  ${({ theme }) => theme.typography.heading04};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const ResultDesc = styled.p`
  ${({ theme }) => theme.typography.body01Regular};
  margin: ${({ theme }) => theme.spacing.x3} 0 ${({ theme }) => theme.spacing.x6};
  color: ${({ theme }) => theme.colors.textSecondary};
`;

/** 찾은 아이디를 보여주는 읽기 전용 박스 */
export const ResultBox = styled.div`
  ${({ theme }) => theme.typography.body01Semibold};
  padding: ${({ theme }) => theme.spacing.x5} ${({ theme }) => theme.spacing.x5};
  background-color: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.primaryLight};
  border-radius: ${({ theme }) => theme.radius.md};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

/** 폼 아래 가운데 정렬 버튼 줄 */
export const Actions = styled.div`
  display: flex;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.x3};
  margin-top: ${({ theme }) => theme.spacing.x10};
`;

/** 소셜 로그인 구분선 (Figma 41:25545) */
export const Divider = styled.div`
  ${({ theme }) => theme.typography.body02Regular};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x4};
  margin: ${({ theme }) => theme.spacing.x8} 0 ${({ theme }) => theme.spacing.x5};
  color: ${({ theme }) => theme.colors.textTertiary};

  &::before,
  &::after {
    content: '';
    flex: 1;
    height: 1px;
    background-color: ${({ theme }) => theme.colors.borderSubtle};
  }
`;

export const SocialList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x3};
`;

/** 카카오·네이버 버튼. 브랜드 규정색이라 theme.colors 의 전용 토큰만 사용한다 */
export const SocialButton = styled.button<{ $brand: 'kakao' | 'naver' }>`
  ${({ theme }) => theme.typography.body01Semibold};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.x2};
  width: 100%;
  height: 3.5rem;
  border-radius: ${({ theme }) => theme.radius.md};
  background-color: ${({ theme, $brand }) =>
    $brand === 'kakao' ? theme.colors.kakao : theme.colors.naver};
  color: ${({ theme, $brand }) =>
    $brand === 'kakao' ? theme.colors.kakaoText : theme.colors.naverText};

  &:hover {
    opacity: 0.92;
  }
`;
