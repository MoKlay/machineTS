type TopDiagram = {
  x: number;
  y: number;
};

type Connect = [number, number]

type ConnectionDiagram = {
  connect: Connect;
  "1 -> 2"?: number;
  "2 -> 1"?: number;
  cycle?: number;
};

type Graf = {
  tops: TopDiagram[];
  connections: ConnectionDiagram[];
};
