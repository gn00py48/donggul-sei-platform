import styled from '@emotion/styled';

const Nav = styled.nav`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.x2};
  margin-top: ${({ theme }) => theme.spacing.x12};
`;

const PageButton = styled.button<{ $active?: boolean }>`
  ${({ theme }) => theme.typography.body02Semibold};
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 2.5rem;
  height: 2.5rem;
  padding: 0 ${({ theme }) => theme.spacing.x2};
  border-radius: ${({ theme }) => theme.radius.md};

  background-color: ${({ theme, $active }) => ($active ? theme.colors.primary : 'transparent')};
  color: ${({ theme, $active }) =>
    $active ? theme.colors.textOnPrimary : theme.colors.textSecondary};

  &:hover:not(:disabled) {
    background-color: ${({ theme, $active }) =>
      $active ? theme.colors.primaryHover : theme.colors.primaryBg};
    color: ${({ theme, $active }) => ($active ? theme.colors.textOnPrimary : theme.colors.primary)};
  }

  &:disabled {
    color: ${({ theme }) => theme.colors.textDisabled};
    cursor: not-allowed;
  }
`;

interface PaginationProps {
  /** 1부터 시작 */
  currentPage: number;
  totalPages: number;
  onChange: (page: number) => void;
}

/** 최대 5개 번호만 노출하고 현재 페이지를 가운데에 둔다 */
const getPageNumbers = (currentPage: number, totalPages: number) => {
  const size = Math.min(5, totalPages);
  let start = Math.max(1, currentPage - 2);
  if (start + size - 1 > totalPages) start = totalPages - size + 1;
  return Array.from({ length: size }, (_, index) => start + index);
};

const Pagination = ({ currentPage, totalPages, onChange }: PaginationProps) => {
  if (totalPages <= 1) return null;

  return (
    <Nav aria-label="페이지 이동">
      <PageButton
        type="button"
        disabled={currentPage === 1}
        aria-label="이전 페이지"
        onClick={() => onChange(currentPage - 1)}
      >
        ‹
      </PageButton>

      {getPageNumbers(currentPage, totalPages).map((page) => (
        <PageButton
          key={page}
          type="button"
          $active={page === currentPage}
          aria-current={page === currentPage ? 'page' : undefined}
          onClick={() => onChange(page)}
        >
          {page}
        </PageButton>
      ))}

      <PageButton
        type="button"
        disabled={currentPage === totalPages}
        aria-label="다음 페이지"
        onClick={() => onChange(currentPage + 1)}
      >
        ›
      </PageButton>
    </Nav>
  );
};

export default Pagination;
