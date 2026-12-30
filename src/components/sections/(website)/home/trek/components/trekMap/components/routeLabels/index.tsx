import { MapLabel } from './RouteLabels.Styles';

type Position = {
  x: number;
  y: number;
};

type RouteLabelsProps = {
  routeLabels: {
    start: Position | null;
    end: Position | null;
  };
};

export default function RouteLabels({ routeLabels }: RouteLabelsProps) {
  return (
    <>
      {routeLabels.start && (
        <MapLabel
          className="route-label"
          start
          style={{
            left: routeLabels.start.x,
            top: routeLabels.start.y,
          }}
        >
          <span>◉</span>
          <span>DÉPART</span>
        </MapLabel>
      )}

      {routeLabels.end && (
        <MapLabel
          className="route-label"
          end
          style={{
            left: routeLabels.end.x,
            top: routeLabels.end.y,
          }}
        >
          <span>⚑</span>
          <span>ARRIVÉE</span>
        </MapLabel>
      )}
    </>
  );
}
