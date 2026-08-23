import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import styled from '@emotion/styled';
import { getNews } from '@/apis/services';
import { queryKeys } from '@/apis/queryKeys';
import Badge, { type BadgeTone } from '@/components/common/Badge';
import EmptyState from '@/components/common/EmptyState';
import FilterChips, { type FilterOption } from '@/components/common/FilterChips';
import { PATH } from '@/routes/paths';
import type { NewsKind } from '@/types';
import * as S from '../HomePage.styled';

/** 전체가 기본 뷰이고 성과/공지사항/일정으로 좁혀 본다 (교수님 피드백 반영 방식) */
const FILTERS: FilterOption[] = [
  { value: '', label: '전체' },
  { value: '성과', label: '성과' },
  { value: '공지사항', label: '공지사항' },
  { value: '일정', label: '일정' },
];

const TONE_BY_KIND: Record<NewsKind, BadgeTone> = {
  성과: 'success',
  공지사항: 'neutral',
  일정: 'warning',
};

/** 유형별 '더보기' 목적지 */
const MORE_LINK_BY_KIND: Record<string, string> = {
  '': PATH.COMM.NOTICE,
  성과: PATH.RSLT.EVENT,
  공지사항: PATH.COMM.NOTICE,
  일정: PATH.PROG.SCHEDULE,
};

const List = styled.ul`
  margin-top: ${({ theme }) => theme.spacing.x6};
  border-top: 2px solid ${({ theme }) => theme.colors.textPrimary};
`;

const Row = styled(Link)`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.x5};
  padding: ${({ theme }) => theme.spacing.x5} ${({ theme }) => theme.spacing.x3};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};

  &:hover {
    background-color: ${({ theme }) => theme.colors.background};
  }
`;

const Title = styled.span`
  ${({ theme }) => theme.typography.body01Semibold};
  flex: 1;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Dday = styled.span`
  ${({ theme }) => theme.typography.body02Semibold};
  color: ${({ theme }) => theme.colors.primary};
`;

const Date = styled.span`
  ${({ theme }) => theme.typography.body02Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
  white-space: nowrap;
`;

/** 「소식 & 일정」 — 성과·공지사항·일정을 하나의 목록으로 통합 (MAIN_001-03) */
const NewsSection = () => {
  const [kind, setKind] = useState('');
  const { data } = useQuery({
    queryKey: queryKeys.home.news(kind),
    queryFn: () => getNews(kind),
  });

  return (
    <S.Section $muted>
      <S.Inner>
        <S.SectionHead>
          <div>
            <S.SectionTitle>소식 &amp; 일정</S.SectionTitle>
            <S.SectionDesc>성과와 공지사항, 다가오는 일정을 한곳에서 확인하세요.</S.SectionDesc>
          </div>
          <S.MoreLink to={MORE_LINK_BY_KIND[kind] ?? PATH.COMM.NOTICE}>더보기 →</S.MoreLink>
        </S.SectionHead>

        <FilterChips options={FILTERS} value={kind} onChange={setKind} label="소식 유형 필터" />

        {data && data.length > 0 ? (
          <List>
            {data.map((item) => (
              <li key={`${item.kind}-${item.id}`}>
                <Row to={item.href}>
                  <Badge tone={TONE_BY_KIND[item.kind]}>{item.kind}</Badge>
                  <Title>{item.title}</Title>
                  {item.dday !== undefined && <Dday>D-{item.dday}</Dday>}
                  <Date>{item.date}</Date>
                </Row>
              </li>
            ))}
          </List>
        ) : (
          <EmptyState message="등록된 소식이 없습니다" />
        )}
      </S.Inner>
    </S.Section>
  );
};

export default NewsSection;
