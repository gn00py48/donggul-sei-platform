import styled from '@emotion/styled';

const List = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.x2};
`;

const Chip = styled.button<{ $active: boolean }>`
  ${({ theme }) => theme.typography.body02Semibold};
  height: 2.625rem;
  padding: 0 ${({ theme }) => theme.spacing.x5};
  border-radius: ${({ theme }) => theme.radius.pill};
  white-space: nowrap;
  transition:
    background-color 0.15s ease,
    color 0.15s ease;

  background-color: ${({ theme, $active }) =>
    $active ? theme.colors.primary : theme.colors.surfaceMuted};
  color: ${({ theme, $active }) =>
    $active ? theme.colors.textOnPrimary : theme.colors.textSecondary};

  &:hover {
    background-color: ${({ theme, $active }) =>
      $active ? theme.colors.primaryHover : theme.colors.primaryBg};
    color: ${({ theme, $active }) => ($active ? theme.colors.textOnPrimary : theme.colors.primary)};
  }
`;

export interface FilterOption {
  /** 필터 값. '' 이면 전체 */
  value: string;
  label: string;
}

interface FilterChipsProps {
  options: FilterOption[];
  value: string;
  onChange: (value: string) => void;
  /** 접근성 라벨 */
  label?: string;
}

/** 목록 화면 공통 필터. 기본값은 항상 '전체'(value: '') */
const FilterChips = ({ options, value, onChange, label = '분류 필터' }: FilterChipsProps) => (
  <List role="group" aria-label={label}>
    {options.map((option) => (
      <Chip
        key={option.value}
        type="button"
        $active={option.value === value}
        aria-pressed={option.value === value}
        onClick={() => onChange(option.value)}
      >
        {option.label}
      </Chip>
    ))}
  </List>
);

export default FilterChips;
