import { MapTooltip, MapTooltipText } from './RegionTooltip.Styles';

type RegionTooltipProps = {
  activeRegionName: string | undefined;
};

export default function RegionTooltip({
  activeRegionName,
}: RegionTooltipProps) {
  return (
    <MapTooltip visible={Boolean(activeRegionName)}>
      <MapTooltipText>{activeRegionName}</MapTooltipText>
    </MapTooltip>
  );
}
