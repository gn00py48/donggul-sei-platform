import styled from '@emotion/styled';

const Frame = styled.div<{ $ratio: string; $radius: string }>`
  position: relative;
  width: 100%;
  aspect-ratio: ${({ $ratio }) => $ratio};
  overflow: hidden;
  border-radius: ${({ $radius }) => $radius};
  background-color: ${({ theme }) => theme.colors.surfaceMuted};

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.2s ease;
  }
`;

/** 사진이 없을 때 쓰는 브랜드 톤 플레이스홀더 — 회색 박스보다 완성도가 높다 */
const Placeholder = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  padding: ${({ theme }) => theme.spacing.x4};
  background:
    radial-gradient(120% 120% at 100% 0%, rgba(255, 255, 255, 0.35) 0%, transparent 55%),
    linear-gradient(135deg, ${({ theme }) => theme.colors.primary} 0%, #205bbf 100%);
`;

const Label = styled.span`
  ${({ theme }) => theme.typography.body01Semibold};
  color: ${({ theme }) => theme.colors.textOnPrimary};
  text-align: center;
  opacity: 0.92;
`;

interface ThumbnailProps {
  src?: string;
  /** 사진이 없을 때 플레이스홀더에 표시할 문구 (보통 콘텐츠 유형) */
  label: string;
  /** 기본 16:9, 숏폼은 '9 / 16' */
  ratio?: string;
  radius?: string;
}

const Thumbnail = ({ src, label, ratio = '16 / 9', radius = '0' }: ThumbnailProps) => (
  <Frame $ratio={ratio} $radius={radius}>
    {src ? (
      <img src={src} alt="" loading="lazy" />
    ) : (
      <Placeholder aria-hidden>
        <Label>{label}</Label>
      </Placeholder>
    )}
  </Frame>
);

export default Thumbnail;
