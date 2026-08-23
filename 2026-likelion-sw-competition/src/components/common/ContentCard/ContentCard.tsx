import { Link } from 'react-router-dom';
import styled from '@emotion/styled';
import Thumbnail from '@/components/common/Thumbnail';

const Card = styled(Link)`
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  border-radius: ${({ theme }) => theme.radius.xl};
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadow.raised};
  }

  &:hover img {
    transform: scale(1.03);
  }
`;

const Body = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x2};
  padding: ${({ theme }) => theme.spacing.x5};
`;

const Category = styled.span`
  ${({ theme }) => theme.typography.body03Semibold};
  color: ${({ theme }) => theme.colors.primary};
`;

const Title = styled.p`
  ${({ theme }) => theme.typography.body01Semibold};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Meta = styled.p`
  ${({ theme }) => theme.typography.body03Regular};
  margin-top: auto;
  color: ${({ theme }) => theme.colors.textTertiary};
`;

interface ContentCardProps {
  to: string;
  title: string;
  category: string;
  date: string;
  /** 등록 주체. 지정하면 날짜 위에 표기된다 (Figma 성과갤러리 기준) */
  author?: string;
  thumbnailUrl?: string;
  /** 카드 비율. 숏폼은 '9 / 16' */
  ratio?: string;
}

const ContentCard = ({
  to,
  title,
  category,
  date,
  author,
  thumbnailUrl,
  ratio = '16 / 9',
}: ContentCardProps) => (
  <Card to={to}>
    <Thumbnail src={thumbnailUrl} label={category} ratio={ratio} />
    <Body>
      <Category>{category}</Category>
      <Title>{title}</Title>
      <Meta>{author ? `${author} · ${date}` : date}</Meta>
    </Body>
  </Card>
);

export default ContentCard;
