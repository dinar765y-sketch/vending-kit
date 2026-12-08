import React from 'react';
import { StageState, CharacterEntity } from './stage';
import { ThemePalette } from './look';
import { CameraTransform } from './takes';

interface SetSceneProps {
  stage: StageState;
  palette: ThemePalette;
  camera: CameraTransform;
  captionLine: string;
}

const CharacterRig: React.FC<{ char: CharacterEntity; palette: ThemePalette }> = ({
  char,
  palette,
}) => {
  const costumeFill =
    char.costume === 'tech_polo_vest_id'
      ? '#0284C7'
      : char.costume === 'canteen_apron_tee'
      ? '#16A34A'
      : char.costume === 'guard_uniform_hat'
      ? '#334155'
      : '#F59E0B';

  return (
    <g transform={`translate(${char.x}, ${char.y}) scale(${char.scale})`}>
      {/* Garis gerak komedi tajam tanpa blur */}
      {char.motionLines && (
        <g stroke={palette.alertAccent} strokeWidth={4} strokeLinecap="round">
          <line x1={-95} y1={-160} x2={-72} y2={-172} />
          <line x1={-100} y1={-130} x2={-75} y2={-130} />
          <line x1={82} y1={-165} x2={104} y2={-176} />
        </g>
      )}

      {/* Kaki tegas */}
      <line
        x1={-14}
        y1={20}
        x2={-34}
        y2={135}
        stroke={palette.inkColor}
        strokeWidth={10}
        strokeLinecap="round"
      />
      <line
        x1={14}
        y1={20}
        x2={34}
        y2={135}
        stroke={palette.inkColor}
        strokeWidth={10}
        strokeLinecap="round"
      />

      {/* Badan / kostum */}
      <rect
        x={-36}
        y={-85}
        width={72}
        height={110}
        rx={18}
        fill={costumeFill}
        stroke={palette.inkColor}
        strokeWidth={6}
      />

      {/* Lengan */}
      <line
        x1={-36}
        y1={-60}
        x2={-82}
        y2={-15}
        stroke={palette.inkColor}
        strokeWidth={9}
        strokeLinecap="round"
      />
      <line
        x1={36}
        y1={-60}
        x2={84}
        y2={-25}
        stroke={palette.inkColor}
        strokeWidth={9}
        strokeLinecap="round"
      />

      {/* Properti di tangan sesuai peran */}
      {char.prop === 'coffee_mug' && (
        <g transform="translate(-96, -24)">
          <rect
            x={0}
            y={0}
            width={28}
            height={34}
            rx={5}
            fill="#FFFFFF"
            stroke={palette.inkColor}
            strokeWidth={4}
          />
        </g>
      )}
      {char.prop === 'access_keycard' && (
        <g transform="translate(82, -45)">
          <rect
            x={0}
            y={0}
            width={44}
            height={28}
            rx={4}
            fill="#FACC15"
            stroke={palette.inkColor}
            strokeWidth={4}
          />
          <text
            x={22}
            y={18}
            textAnchor="middle"
            fontSize={9}
            fontWeight="800"
            fill={palette.inkColor}
          >
            CARD
          </text>
        </g>
      )}
      {char.prop === 'clipboard_log' && (
        <g transform="translate(82, -42)">
          <rect
            x={0}
            y={0}
            width={34}
            height={44}
            rx={4}
            fill="#FFFFFF"
            stroke={palette.inkColor}
            strokeWidth={4}
          />
        </g>
      )}

      {/* Kepala bulat besar ber-outline tegas */}
      <circle
        cx={0}
        cy={-155}
        r={74}
        fill="#FFFFFF"
        stroke={palette.inkColor}
        strokeWidth={7}
      />

      {/* Atribut topi / identitas kostum */}
      {char.costume === 'campus_hoodie_cap' && (
        <path
          d="M -68 -175 Q 0 -240 74 -172 Z"
          fill="#EF4444"
          stroke={palette.inkColor}
          strokeWidth={6}
        />
      )}
      {char.costume === 'guard_uniform_hat' && (
        <rect
          x={-66}
          y={-228}
          width={132}
          height={26}
          rx={8}
          fill="#1E293B"
          stroke={palette.inkColor}
          strokeWidth={5}
        />
      )}

      {/* Mata & ekspresi wajah */}
      <circle cx={-24} cy={-162} r={8} fill={palette.inkColor} />
      <circle cx={24} cy={-162} r={8} fill={palette.inkColor} />

      {char.expression === 'focused_brow' && (
        <>
          <line
            x1={-40}
            y1={-182}
            x2={-8}
            y2={-173}
            stroke={palette.inkColor}
            strokeWidth={6}
            strokeLinecap="round"
          />
          <line
            x1={40}
            y1={-182}
            x2={8}
            y2={-173}
            stroke={palette.inkColor}
            strokeWidth={6}
            strokeLinecap="round"
          />
        </>
      )}

      {char.expression === 'calm_smug_grin' ? (
        <path
          d="M -22 -128 Q 4 -116 28 -134"
          fill="none"
          stroke={palette.inkColor}
          strokeWidth={6}
          strokeLinecap="round"
        />
      ) : char.expression === 'shocked_gasp' || char.expression === 'nervous_sweat_drop' ? (
        <ellipse
          cx={0}
          cy={-124}
          rx={15}
          ry={20}
          fill={palette.inkColor}
        />
      ) : (
        <line
          x1={-18}
          y1={-126}
          x2={18}
          y2={-126}
          stroke={palette.inkColor}
          strokeWidth={6}
          strokeLinecap="round"
        />
      )}

      {/* Tetesan keringat dingin */}
      {char.expression === 'nervous_sweat_drop' && (
        <path
          d="M 56 -192 C 66 -176, 66 -164, 56 -158 C 46 -164, 46 -176, 56 -192 Z"
          fill="#38BDF8"
          stroke={palette.inkColor}
          strokeWidth={4}
        />
      )}
    </g>
  );
};

export const SetScene: React.FC<SetSceneProps> = ({
  stage,
  palette,
  camera,
  captionLine,
}) => {
  const camTransform = `translate(${540 + camera.translateX + camera.jitterX}, ${
    960 + camera.translateY + camera.jitterY
  }) scale(${camera.scale}) translate(-540, -960)`;

  return (
    <svg
      viewBox="0 0 1080 1920"
      width="1080"
      height="1920"
      shapeRendering="geometricPrecision"
      textRendering="geometricPrecision"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        backgroundColor: palette.wallTop,
      }}
    >
      <defs>
        <linearGradient id="bgWallGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={palette.wallTop} />
          <stop offset="100%" stopColor={palette.wallBottom} />
        </linearGradient>
      </defs>

      <g transform={camTransform}>
        {/* Latar dinding & lantai koridor kantin HD */}
        <rect x={0} y={0} width={1080} height={1340} fill="url(#bgWallGrad)" />
        <rect
          x={0}
          y={1340}
          width={1080}
          height={580}
          fill={palette.floorColor}
          stroke={palette.inkColor}
          strokeWidth={4}
        />

        {/* Kamera CCTV lorong */}
        <g transform="translate(830, 350)">
          <rect
            x={0}
            y={0}
            width={130}
            height={64}
            rx={10}
            fill="#FFFFFF"
            stroke={palette.inkColor}
            strokeWidth={5}
          />
          <circle cx={28} cy={32} r={12} fill={palette.alertAccent} />
          <text
            x={82}
            y={39}
            textAnchor="middle"
            fontSize={20}
            fontWeight="800"
            fill={palette.inkColor}
          >
            CCTV
          </text>
        </g>

        {/* Meja konter kantin */}
        <rect
          x={60}
          y={1140}
          width={340}
          height={210}
          rx={16}
          fill="#E2E8F0"
          stroke={palette.inkColor}
          strokeWidth={6}
        />

        {/* Mesin minuman otomatis */}
        <g transform={`translate(${stage.props.vendingMachineX}, ${stage.props.vendingMachineY})`}>
          <rect
            x={0}
            y={0}
            width={280}
            height={580}
            rx={22}
            fill="#FFFFFF"
            stroke={palette.inkColor}
            strokeWidth={7}
          />
          {/* Panel kaca & status */}
          <rect
            x={26}
            y={32}
            width={228}
            height={230}
            rx={12}
            fill="#F1F5F9"
            stroke={palette.inkColor}
            strokeWidth={4}
          />
          <text
            x={140}
            y={92}
            textAnchor="middle"
            fontSize={24}
            fontWeight="800"
            fill={palette.inkColor}
          >
            KEMBALIAN: {stage.props.changeDispensed}
          </text>
          <text
            x={140}
            y={142}
            textAnchor="middle"
            fontSize={22}
            fontWeight="800"
            fill={palette.primaryAccent}
          >
            TERJUAL: {stage.props.cansSold} | KOIN: {stage.props.coinsInDrawer}
          </text>
          <text
            x={140}
            y={192}
            textAnchor="middle"
            fontSize={24}
            fontWeight="900"
            fill={palette.alertAccent}
          >
            KALENG HILANG: {stage.props.cansMissing}
          </text>

          {/* Gembok pintu depan */}
          <rect
            x={210}
            y={310}
            width={44}
            height={52}
            rx={8}
            fill="#FACC15"
            stroke={palette.inkColor}
            strokeWidth={4}
          />
        </g>

        {/* Panel ilustrasi cutaway saat segmen reveal */}
        {stage.segmentId === 'reveal' && (
          <g id="ilustrasi-cutaway">
            <rect
              x={110}
              y={430}
              width={860}
              height={540}
              rx={24}
              fill="#FFFFFF"
              stroke={palette.alertAccent}
              strokeWidth={6}
            />
            <text
              x={540}
              y={490}
              textAnchor="middle"
              fontSize={34}
              fontWeight="900"
              fill={palette.alertAccent}
            >
              ILUSTRASI JALUR LOKER TERSEMBUNYI
            </text>

            {/* Jalur peluncur tersembunyi ke loker ruang sebelah */}
            <path
              d="M 380 760 L 580 760 L 760 830"
              fill="none"
              stroke={palette.alertAccent}
              strokeWidth={12}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polygon points="755,815 785,840 748,844" fill={palette.alertAccent} />

            {/* Loker ruang sebelah */}
            <rect
              x={740}
              y={660}
              width={180}
              height={240}
              rx={14}
              fill="#FEF2F2"
              stroke={palette.inkColor}
              strokeWidth={6}
            />
            <text
              x={830}
              y={785}
              textAnchor="middle"
              fontSize={26}
              fontWeight="800"
              fill={palette.inkColor}
            >
              LOKER
            </text>
          </g>
        )}

        {/* Karakter aktif */}
        {stage.characters.map((char) => (
          <CharacterRig key={char.id} char={char} palette={palette} />
        ))}
      </g>

      {/* Badge atas HD tanpa blur */}
      {camera.badgeText && (
        <g transform="translate(540, 170)">
          <rect
            x={-280}
            y={-36}
            width={560}
            height={72}
            rx={16}
            fill={palette.captionBg}
            stroke={palette.captionText}
            strokeWidth={4}
          />
          <text
            x={0}
            y={12}
            textAnchor="middle"
            fontSize={32}
            fontWeight="900"
            fill={palette.captionText}
          >
            {camera.badgeText}
          </text>
        </g>
      )}

      {/* Subtitle / caption bawah 1080x1920 tajam */}
      <g transform="translate(540, 1650)">
        <rect
          x={-470}
          y={-58}
          width={940}
          height={116}
          rx={18}
          fill={palette.captionBg}
          fillOpacity={0.94}
          stroke={palette.captionText}
          strokeWidth={4}
        />
        <text
          x={0}
          y={12}
          textAnchor="middle"
          fontSize={30}
          fontWeight="800"
          fill="#FFFFFF"
        >
          {captionLine}
        </text>
      </g>
    </svg>
  );
};
