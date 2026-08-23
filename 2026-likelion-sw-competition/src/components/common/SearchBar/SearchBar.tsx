import { useState, type FormEvent } from 'react';
import styled from '@emotion/styled';

const Form = styled.form`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x3};
  width: 100%;
  height: 4.5rem;
  padding: 0 ${({ theme }) => theme.spacing.x6};
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.xl};

  &:focus-within {
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const Input = styled.input`
  ${({ theme }) => theme.typography.body01Regular};
  flex: 1;
  border: none;
  outline: none;
  background: none;

  &::placeholder {
    color: ${({ theme }) => theme.colors.textTertiary};
  }
`;

const SubmitButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  color: ${({ theme }) => theme.colors.textTertiary};

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

interface SearchBarProps {
  placeholder?: string;
  defaultValue?: string;
  onSearch: (keyword: string) => void;
}

const SearchBar = ({
  placeholder = '검색어를 입력해주세요.',
  defaultValue = '',
  onSearch,
}: SearchBarProps) => {
  const [keyword, setKeyword] = useState(defaultValue);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSearch(keyword.trim());
  };

  return (
    <Form role="search" onSubmit={handleSubmit}>
      <Input
        type="search"
        value={keyword}
        placeholder={placeholder}
        aria-label="검색어"
        onChange={(event) => setKeyword(event.target.value)}
      />
      <SubmitButton type="submit" aria-label="검색">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
          <path d="m16.5 16.5 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </SubmitButton>
    </Form>
  );
};

export default SearchBar;
