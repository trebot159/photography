import React from 'react';

interface DofFovVisualizationProps {
  dof: {
    near: string;
    far: string;
    total: string;
  };
  fov: {
    horizontal: string;
    vertical: string;
  };
  distance: number;
}

const DofFovVisualization: React.FC<DofFovVisualizationProps> = ({ dof, fov, distance }) => {
  const width = 800;
  const height = 400;
  const cameraX = 50;
  const cameraY = height / 2;
  const subjectX = cameraX + distance * 50; // Scale distance for visualization

  const fovAngle = parseFloat(fov.horizontal);
  const fovRadians = fovAngle * (Math.PI / 180);

  const nearDof = parseFloat(dof.near) * 50;
  const farDof = parseFloat(dof.far);
  const isInfiniteDof = farDof < 0;

  const dofWidth = isInfiniteDof ? width - nearDof : (farDof * 50) - nearDof;

  return (
    <svg width="100%" viewBox={`0 0 ${width} ${height}`}>
      <defs>
        <linearGradient id="infiniteDofGradient" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="rgba(0, 128, 255, 0.2)" />
          <stop offset="100%" stopColor="rgba(0, 128, 255, 0)" />
        </linearGradient>
      </defs>

      {/* Camera */}
      <circle cx={cameraX} cy={cameraY} r="10" fill="black" />

      {/* Subject */}
      <line x1={subjectX} y1={cameraY - 20} x2={subjectX} y2={cameraY + 20} stroke="red" strokeWidth="2" />
      <text x={subjectX - 10} y={cameraY - 30} fill="red">Subject</text>

      {/* FOV */}
      <line
        x1={cameraX}
        y1={cameraY}
        x2={cameraX + width}
        y2={cameraY - Math.tan(fovRadians / 2) * width}
        stroke="gray"
        strokeDasharray="4"
      />
      <line
        x1={cameraX}
        y1={cameraY}
        x2={cameraX + width}
        y2={cameraY + Math.tan(fovRadians / 2) * width}
        stroke="gray"
        strokeDasharray="4"
      />

      {/* DOF */}
      <rect
        x={cameraX + nearDof}
        y="0"
        width={dofWidth}
        height={height}
        fill={isInfiniteDof ? "url(#infiniteDofGradient)" : "rgba(0, 128, 255, 0.2)"}
      />
    </svg>
  );
};

export default DofFovVisualization;
