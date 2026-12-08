import React from 'react';

/**
 * PhoneMockup – faithfully replicates the two-phone CSS from the reference
 * mockups (green-house, tesfa-cares). Both share identical device CSS.
 *
 * Uses container-query width units (cqw) so the phones scale correctly
 * inside whatever container they are placed in.
 *
 * Props:
 *   screens      – Screen[]  { src: string; label: string }[]
 *   activeA      – number    index shown on phone A (left)
 *   activeB      – number    index shown on phone B (right)
 *   onScreenChangeA – (i) => void
 *   onScreenChangeB – (i) => void
 *   size         – 'full' | 'thumb'
 */
const PhoneMockup = ({
  screens = [],
  activeA = 0,
  activeB = 1,
  onScreenChangeA,
  onScreenChangeB,
  size = 'full',
  instant = false,
}) => {
  const isThumb = size === 'thumb';

  // Clamp indices to available screens
  const idxA = Math.min(activeA, Math.max(screens.length - 1, 0));
  const idxB = Math.min(activeB, Math.max(screens.length - 1, 0));

  const PhoneDevice = ({ screenIndex, phoneClass }) => {    const isA = phoneClass === 'a';
    return (
      <div style={{
        /* .phone + .phone.a / .phone.b — increased width for better visibility */
        position: 'absolute',
        top: isA ? '4cqw' : '9cqw',
        left: isA ? '16cqw' : '53cqw',
        width: '30cqw',
        padding: '0.55cqw',
        borderRadius: '4.8cqw',
        background: 'linear-gradient(135deg, #8a9a92, #2b3631 35%, #a9b8b0 55%, #2b3631 80%)',
        boxShadow: '0 3.5cqw 5cqw rgba(0,0,0,0.7)',
        transform: isA ? 'rotate(-3deg)' : 'rotate(4deg)',
      }}>
        {/* Side buttons via child spans (replace ::before/::after) */}
        <span style={{
          position: 'absolute',
          right: '-0.52cqw',
          top: '26%',
          width: '0.52cqw',
          height: '9cqw',
          borderRadius: '0.3cqw',
          background: '#5b6a63',
        }} />
        <span style={{
          position: 'absolute',
          right: '-0.52cqw',
          top: '37%',
          width: '0.52cqw',
          height: '14cqw',
          borderRadius: '0.3cqw',
          background: '#5b6a63',
        }} />

        {/* .bz – black bezel */}
        <div style={{
          background: '#000',
          borderRadius: '4.4cqw',
          padding: '0.7cqw',
        }}>
          {/* .ps – screen portrait container */}
          <div style={{
            position: 'relative',
            aspectRatio: '574/1258',
            borderRadius: '3.8cqw',
            overflow: 'hidden',
            background: '#1b1f2a',
          }}>
            {/* .cam – camera dot */}
            <div style={{
              position: 'absolute',
              top: '1.3cqw',
              left: '50%',
              width: '1.5cqw',
              height: '1.5cqw',
              marginLeft: '-0.75cqw',
              borderRadius: '50%',
              background: '#030506',
              boxShadow: '0 0 0 0.22cqw #0c1214',
              zIndex: 4,
            }} />

            {/* .sb – status bar */}
            <div style={{
              position: 'absolute',
              top: 0, left: 0, right: 0,
              height: '2cqw',
              padding: '0.3cqw 2cqw 0',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              color: '#fff',
              font: '600 1.1cqw system-ui, sans-serif',
              zIndex: 3,
            }}>
              <span>9:41</span>
              <span>●●●</span>
            </div>

            {/* Screenshots */}
            {screens.map((screen, i) => (
              <div
                key={screen.src}
                style={{
                  position: 'absolute',
                  inset: 0,
                  opacity: i === screenIndex ? 1 : 0,
                  transition: instant ? 'none' : 'opacity 0.6s',
                }}
              >
                <img
                  src={screen.src}
                  alt={screen.label}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    display: 'block',
                    objectFit: 'cover',
                  }}
                />
              </div>
            ))}

            {/* .gp – gesture pill */}
            <div style={{
              position: 'absolute',
              bottom: '0.9cqw',
              left: '50%',
              width: '9cqw',
              height: '0.5cqw',
              marginLeft: '-4.5cqw',
              borderRadius: '1.5cqw',
              background: 'rgba(255,255,255,0.69)',
              zIndex: 3,
            }} />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div>
      {/* .scene – container-query context */}
      <div style={{
        containerType: 'inline-size',
        position: 'relative',
        aspectRatio: '100/70',
        borderRadius: isThumb ? 0 : '16px',
        overflow: 'hidden',
        background: 'radial-gradient(ellipse at 50% 30%, #1a4130, #0a1a14 72%)',
      }}>
        <PhoneDevice screenIndex={idxA} phoneClass="a" />
        <PhoneDevice screenIndex={idxB} phoneClass="b" />
      </div>

      {/* Screen tabs – full size only */}
      {!isThumb && screens.length > 1 && (
        <div style={{
          display: 'flex',
          gap: '6px',
          flexWrap: 'wrap',
          marginTop: '14px',
          justifyContent: 'center',
        }}>
          {screens.map((screen, i) => {
            const isActiveA = i === idxA;
            const isActiveB = i === idxB;
            return (
              <button
                key={screen.src}
                onClick={() => {
                  // Clicking assigns to phone A first, then B
                  if (!isActiveA) {
                    onScreenChangeA?.(i);
                  } else if (!isActiveB) {
                    onScreenChangeB?.(i);
                  }
                }}
                style={{
                  background: isActiveA || isActiveB ? 'var(--ac)' : 'none',
                  border: `1px solid ${isActiveA || isActiveB ? 'var(--ac)' : 'var(--line)'}`,
                  color: isActiveA || isActiveB ? 'var(--onac)' : 'var(--mu)',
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
            );
          })}
        </div>
      )}
    </div>
  );
};

export default PhoneMockup;
