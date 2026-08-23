import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import styled from '@emotion/styled';
import { getPrograms } from '@/apis/services';
import { queryKeys } from '@/apis/queryKeys';
import EmptyState from '@/components/common/EmptyState';
import FilterChips, { type FilterOption } from '@/components/common/FilterChips';
import Thumbnail from '@/components/common/Thumbnail';
import { PROGRAM_PHOTO } from '@/constants/images';
import { PATH, toPath } from '@/routes/paths';
import * as S from '../HomePage.styled';

const TABS: FilterOption[] = [
  { value: '모집중', label: '모집중인 프로그램' },
  { value: '', label: '추천 프로그램' },
];

const Grid = styled.ul`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.x6};
  margin-top: ${({ theme }) => theme.spacing.x6};

  ${({ theme }) => theme.media.laptop} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${({ theme }) => theme.media.mobile} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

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
`;

const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.x2};
  padding: ${({ theme }) => theme.spacing.x5};
`;

const Status = styled.span<{ $open: boolean }>`
  ${({ theme }) => theme.typography.body03Semibold};
  color: ${({ theme, $open }) => ($open ? theme.colors.primary : theme.colors.textTertiary)};
`;

const Title = styled.p`
  ${({ theme }) => theme.typography.heading08};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Meta = styled.p`
  ${({ theme }) => theme.typography.body03Regular};
  color: ${({ theme }) => theme.colors.textTertiary};
`;

/** 홈 > 프로그램 (모집중 / 추천 전환, 카드 4건) */
const ProgramSection = () => {
  const [status, setStatus] = useState('모집중');
  const { data } = useQuery({
    queryKey: queryKeys.programs.list({ status }),
    queryFn: () => getPrograms({ status }),
  });

  const programs = (data ?? []).slice(0, 4);

  return (
    <S.Section>
      <S.Inner>
        <S.SectionHead>
          <S.SectionTitle>프로그램</S.SectionTitle>
          <S.MoreLink to={PATH.APLY.PROGRAM}>더보기 →</S.MoreLink>
        </S.SectionHead>

        <FilterChips options={TABS} value={status} onChange={setStatus} label="프로그램 구분" />

        {programs.length > 0 ? (
          <Grid>
            {programs.map((program) => (
              <li key={program.id}>
                <Card to={toPath(PATH.APLY.PROGRAM_DETAIL, { programId: program.id })}>
                  <Thumbnail src={PROGRAM_PHOTO[program.id]} label={program.target} />
                  <Body>
                    <Status $open={program.status === '모집중'}>{program.status}</Status>
                    <Title>{program.title}</Title>
                    <Meta>
                      {program.applyPeriod} · {program.target}
                    </Meta>
                  </Body>
                </Card>
              </li>
            ))}
          </Grid>
        ) : (
          <EmptyState message="현재 모집중인 프로그램이 없습니다" />
        )}
      </S.Inner>
    </S.Section>
  );
};

export default ProgramSection;
