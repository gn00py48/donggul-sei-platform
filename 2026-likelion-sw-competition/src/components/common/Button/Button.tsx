import type { ButtonHTMLAttributes, ElementType, ReactNode } from 'react';
import * as S from './Button.styled';

export type ButtonVariant = 'primary' | 'secondary' | 'outline';
export type ButtonSize = 'small' | 'medium' | 'large';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Link 등 다른 태그로 렌더링할 때 사용 (`as={Link} to="/path"`) */
  as?: ElementType;
  /** as={Link} 와 함께 사용 */
  to?: string;
  fullWidth?: boolean;
  children: ReactNode;
}

const Button = ({
  variant = 'primary',
  size = 'medium',
  fullWidth = false,
  children,
  ...props
}: ButtonProps) => {
  return (
    <S.Button $variant={variant} $size={size} $fullWidth={fullWidth} {...props}>
      {children}
    </S.Button>
  );
};

export default Button;
