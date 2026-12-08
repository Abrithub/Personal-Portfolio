import React from 'react';

/**
 * DesktopSetup – faithfully replicates the desk-scene CSS from safespeak-mockup.html.
 *
 * Uses container-query width units (cqw) for all positioning and sizing.
 *
 * Props:
 *   webScreens      – Screen[]  screenshots for the monitor
 *   mobileScreens   – Screen[]  screenshots for the desk phone
 *   activeWeb       – number
 *   activeMobile    – number
 *   onWebChange     – (i) => void
 *   onMobileChange  – (i) => void
 *   size            – 'full' | 'thumb'
 */
const DesktopSetup = ({
  webScreens = [],
  mobileScreens = [],
  activeWeb = 0,
  activeMobile = 0,
  onWebChange,
  onMobileChange,
  size = 'full',
  instant = false,
}) => {
  const isThumb = size === 'thumb';

  const webIdx = Math.min(activeWeb, Math.max(webScreens.length - 1, 0));
  const mobIdx = Math.min(activeMobile, Math.max(mobileScreens.length - 1, 0));

  return (
    <div>
      {/* .scene */}
      <div style={{
        containerType: 'inline-size',
        position: 'relative',
        aspectRatio: '100/64',
        borderRadius: isThumb ? 0 : '16px',
        overflow: 'hidden',
        background: 'radial-gradient(ellipse at 40% 20%, #173a2b, #0a1a14 70%)',
      }}>

        {/* .desk – desk surface */}
        <div style={{
          position: 'absolute',
          left: 0, right: 0,
          top: '46cqw',
          bottom: 0,
          background: 'linear-gradient(#1a3d2d, #0f2419 35%, #0a1a14)',
          borderTop: '0.15cqw solid #2c5a45',
        }} />

        {/* .neck – monitor neck */}
        <div style={{
          position: 'absolute',
          left: '37.4cqw',
          top: '40.5cqw',
          width: '5.2cqw',
          height: '6.4cqw',
          background: 'linear-gradient(90deg, #76827d, #d6ddd9 45%, #8a9691)',
          zIndex: 1,
        }} />

        {/* .foot – monitor foot */}
        <div style={{
          position: 'absolute',
          left: '31cqw',
          top: '46.2cqw',
          width: '18cqw',
          height: '1.8cqw',
          borderRadius: '50%',
          background: 'linear-gradient(#e0e6e2, #8b9792)',
          boxShadow: '0 1cqw 2cqw rgba(0,0,0,0.6)',
          zIndex: 1,
        }} />

        {/* .mon – monitor body */}
        <div style={{
          position: 'absolute',
          left: '3cqw',
          top: '4cqw',
          width: '74cqw',
          padding: '0.55cqw 0.55cqw 0',
          background: '#0b0e0d',
          borderRadius: '1cqw',
          boxShadow: '0 0 0 0.15cqw #3a4540, 0 2cqw 4cqw rgba(0,0,0,0.6)',
          zIndex: 2,
        }}>
          {/* .glass – screen */}
          <div style={{
            position: 'relative',
            aspectRatio: '1352/639',
            overflow: 'hidden',
            background: '#000',
            borderRadius: '0.3cqw',
          }}>
            {/* glass sheen overlay */}
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(115deg, rgba(255,255,255,0.08), transparent 38%)',
              pointerEvents: 'none',
              zIndex: 3,
            }} />

            {/* Web screenshots */}
            {webScreens.map((screen, i) => (
              <img
                key={screen.src}
                src={screen.src}
                alt={screen.label}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  opacity: i === webIdx ? 1 : 0,
                  transition: instant ? 'none' : 'opacity 0.6s',
                  display: 'block',
                }}
              />
            ))}
          </div>

          {/* .chin – monitor chin with camera dot */}
          <div style={{
            height: '2.2cqw',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <i style={{
              width: '0.6cqw',
              height: '0.6cqw',
              borderRadius: '50%',
              background: '#2d3834',
              display: 'inline-block',
            }} />
          </div>
        </div>

        {/* .plane – keyboard plane (perspective-rotated) */}
        <div style={{
          position: 'absolute',
          left: 0,
          top: '50cqw',
          width: '100cqw',
          height: '18cqw',
          transformOrigin: '50% 0',
          transform: 'perspective(220cqw) rotateX(60deg)',
          zIndex: 3,
        }}>
          {/* .kb – keyboard block */}
          <div style={{
            position: 'absolute',
            left: '25cqw',
            top: '3cqw',
            width: '30cqw',
            padding: '0.9cqw',
            background: 'linear-gradient(#46524d, #2c3631)',
            borderRadius: '0.8cqw',
            boxShadow: '0 0.6cqw 1.2cqw rgba(0,0,0,0.7), inset 0 0.1cqw 0 #6a7872',
          }}>
            {/* Key rows — representative layout */}
            {[
              [1,1,1,1,1,1,1,1,1,1,1,1,1],
              [1.5,1,1,1,1,1,1,1,1,1,1,1,1.5],
              [1.7,1,1,1,1,1,1,1,1,1,1,1.3],
              [2,1,1,1,1,1,1,1,1,1,2],
              [1.3,1.3,5,1.3,1.3],
            ].map((row, ri) => (
              <div key={ri} style={{
                display: 'flex',
                marginBottom: ri === 4 ? 0 : '0.22cqw',
              }}>
                {row.map((w, ki) => (
                  <div key={ki} style={{
                    flex: `none`,
                    width: `${w * 1.88}cqw`,
                    height: ri === 0 ? '1cqw' : '1.75cqw',
                    marginRight: '0.22cqw',
                    borderRadius: '0.3cqw',
                    background: 'linear-gradient(#2a3330, #171d1b)',
                    boxShadow: '0 0.15cqw 0 #090c0b, inset 0 0.1cqw 0 #3d4944',
                  }} />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* .mouse */}
        <div style={{
          position: 'absolute',
          left: '60cqw',
          top: '4cqw',
          width: '5.2cqw',
          height: '10cqw',
          borderRadius: '2.6cqw',
          background: 'linear-gradient(100deg, #55625c, #2c3631 60%, #1f2824)',
          boxShadow: '0 0.8cqw 1.4cqw rgba(0,0,0,0.7), inset 0 0.12cqw 0 #7a8983',
          zIndex: 2,
        }}>
          {/* mouse line */}
          <div style={{
            position: 'absolute',
            left: '50%',
            top: 0,
            height: '42%',
            width: '0.12cqw',
            boxShadow: '0 0 0 0.06cqw #0e1412',
          }} />
        </div>

        {/* .phone – desk phone (right side) */}
        <div style={{
          position: 'absolute',
          left: '75cqw',
          top: '23cqw',
          width: '17cqw',
          padding: '0.3cqw',
          borderRadius: '2.7cqw',
          background: 'linear-gradient(135deg, #8a9a92, #2b3631 35%, #a9b8b0 55%, #2b3631 80%)',
          boxShadow: '0 2.5cqw 3.5cqw rgba(0,0,0,0.7)',
          zIndex: 5,
        }}>
          {/* side buttons */}
          <span style={{
            position: 'absolute',
            right: '-0.28cqw',
            top: '26%',
            width: '0.28cqw',
            height: '5cqw',
            borderRadius: '0.2cqw',
            background: '#5b6a63',
          }} />
          <span style={{
            position: 'absolute',
            right: '-0.28cqw',
            top: '37%',
            width: '0.28cqw',
            height: '8cqw',
            borderRadius: '0.2cqw',
            background: '#5b6a63',
          }} />

          {/* bezel */}
          <div style={{
            background: '#000',
            borderRadius: '2.4cqw',
            padding: '0.38cqw',
          }}>
            {/* screen */}
            <div style={{
              position: 'relative',
              aspectRatio: '574/1258',
              borderRadius: '2.05cqw',
              overflow: 'hidden',
              background: '#1b2347',
            }}>
              {/* camera */}
              <div style={{
                position: 'absolute',
                top: '0.75cqw',
                left: '50%',
                width: '0.85cqw',
                height: '0.85cqw',
                marginLeft: '-0.42cqw',
                borderRadius: '50%',
                background: '#030506',
                boxShadow: '0 0 0 0.12cqw #0c1214',
                zIndex: 3,
              }} />

              {/* status bar */}
              <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0,
                height: '2.5cqw',
                padding: '0.55cqw 1.4cqw 0',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                color: '#fff',
                font: '600 0.95cqw system-ui, sans-serif',
                zIndex: 2,
              }}>
                <span>9:41</span>
                <span>●●●</span>
              </div>

              {/* Mobile screenshots */}
              {mobileScreens.map((screen, i) => (
                <img
                  key={screen.src}
                  src={screen.src}
                  alt={screen.label}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    opacity: i === mobIdx ? 1 : 0,
                    transition: instant ? 'none' : 'opacity 0.6s',
                    display: 'block',
                  }}
                />
              ))}

              {/* gesture pill */}
              <div style={{
                position: 'absolute',
                bottom: '0.5cqw',
                left: '50%',
                width: '5cqw',
                height: '0.28cqw',
                marginLeft: '-2.5cqw',
                borderRadius: '1cqw',
                background: 'rgba(255,255,255,0.6)',
                zIndex: 3,
              }} />
            </div>
          </div>
        </div>

        {/* phone shadow */}
        <div style={{
          position: 'absolute',
          left: '74cqw',
          top: '59cqw',
          width: '19cqw',
          height: '2.4cqw',
          borderRadius: '50%',
          background: 'rgba(0,0,0,0.6)',
          filter: 'blur(0.8cqw)',
          zIndex: 4,
        }} />

      </div>{/* end .scene */}

      {/* Screen tabs – full size only */}
      {!isThumb && (webScreens.length > 1 || mobileScreens.length > 1) && (
        <div style={{
          display: 'flex',
          gap: '6px',
          flexWrap: 'wrap',
          marginTop: '14px',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          {webScreens.length > 1 && (
            <>
              <span style={{ fontSize: '12px', color: 'var(--mu)', marginRight: '4px' }}>Web</span>
              {webScreens.map((screen, i) => (
                <button
                  key={screen.src}
                  onClick={() => onWebChange?.(i)}
                  style={{
                    background: i === webIdx ? 'var(--ac)' : 'none',
                    border: `1px solid ${i === webIdx ? 'var(--ac)' : 'var(--line)'}`,
                    color: i === webIdx ? 'var(--onac)' : 'var(--mu)',
                    borderRadius: '99px',
                    padding: '5px 12px',
                    fontFamily: 'inherit',
                    fontSize: '12px',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  {screen.label}
                </button>
              ))}
            </>
          )}
          {mobileScreens.length > 1 && (
            <>
              <span style={{ fontSize: '12px', color: 'var(--mu)', marginLeft: '8px', marginRight: '4px' }}>Mobile</span>
              {mobileScreens.map((screen, i) => (
                <button
                  key={screen.src}
                  onClick={() => onMobileChange?.(i)}
                  style={{
                    background: i === mobIdx ? 'var(--ac)' : 'none',
                    border: `1px solid ${i === mobIdx ? 'var(--ac)' : 'var(--line)'}`,
                    color: i === mobIdx ? 'var(--onac)' : 'var(--mu)',
                    borderRadius: '99px',
                    padding: '5px 12px',
                    fontFamily: 'inherit',
                    fontSize: '12px',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  {screen.label}
                </button>
              ))}
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default DesktopSetup;
