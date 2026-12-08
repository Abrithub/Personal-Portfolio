import React, { useState } from 'react';

/**
 * LaptopMockup – faithfully replicates the laptop CSS from the reference mockups
 * (black-and-brown, tesfa, visit-jimma). All three share identical device CSS.
 *
 * Props:
 *   screens      – Screen[]  { src: string; label: string }[]
 *   urlLabel     – string    text shown in the browser address bar
 *   activeIndex  – number    index of the currently-visible screenshot
 *   onScreenChange – (i) => void
 *   size         – 'full' | 'thumb'   controls padding/border dimensions
 */
const LaptopMockup = ({ screens = [], urlLabel = '', activeIndex = 0, onScreenChange, size = 'full', instant = false }) => {
  const [hovered, setHovered] = useState(false);
  const isThumb = size === 'thumb';

  return (
    <div
      style={{
        /* .rig */
        transform: hovered
          ? 'perspective(1500px) rotateY(0deg) rotateX(0deg)'
          : 'perspective(2200px) rotateY(-9deg) rotateX(3deg)',
        transition: 'transform 0.5s',
        transformOrigin: 'center bottom',
        padding: isThumb ? '0' : '0 5%',
        minWidth: 0,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* .lap – the lid */}
      <div style={{
        background: '#1a1f1d',
        border: `${isThumb ? '1px' : '2px'} solid #2c3a34`,
        borderRadius: isThumb ? '6px 6px 0 0' : '14px 14px 0 0',
        padding: isThumb ? '4px 4px 0' : '10px 10px 0',
        boxShadow: isThumb ? 'none' : '0 20px 50px rgba(0,0,0,0.5)',
      }}>
        {/* .bar – browser chrome */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          background: '#21302a',
          borderRadius: isThumb ? '4px 4px 0 0' : '8px 8px 0 0',
          padding: isThumb ? '3px 6px' : '7px 10px',
        }}>
          <i style={{ width: isThumb ? '5px' : '9px', height: isThumb ? '5px' : '9px', borderRadius: '50%', background: '#44574e', flexShrink: 0 }} />
          <i style={{ width: isThumb ? '5px' : '9px', height: isThumb ? '5px' : '9px', borderRadius: '50%', background: '#44574e', flexShrink: 0 }} />
          <i style={{ width: isThumb ? '5px' : '9px', height: isThumb ? '5px' : '9px', borderRadius: '50%', background: '#44574e', flexShrink: 0 }} />
          <span style={{
            flex: 1,
            marginLeft: '10px',
            background: '#0f1a15',
            borderRadius: '99px',
            fontSize: isThumb ? '9px' : '11px',
            color: 'var(--mu)',
            padding: isThumb ? '2px 8px' : '4px 12px',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}>
            {urlLabel}
          </span>
        </div>

        {/* .scr – screen area */}
        <div style={{
          position: 'relative',
          aspectRatio: '1100/520',
          background: '#000',
          overflow: 'hidden',
        }}>
          {screens.map((screen, i) => (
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
                opacity: i === activeIndex ? 1 : 0,
                transition: instant ? 'none' : 'opacity 0.6s',
                display: 'block',
              }}
            />
          ))}
        </div>
      </div>

      {/* .base – aluminium base strip */}
      <div style={{
        height: isThumb ? '6px' : '14px',
        background: 'linear-gradient(#3a4a43, #1c2622)',
        borderRadius: '0 0 18px 18px',
        margin: isThumb ? '0 -6%' : '0 -4%',
      }} />

      {/* .deckwrap – keyboard area */}
      {!isThumb && (
        <div style={{
          position: 'relative',
          height: '66px',
          margin: '0 -2%',
        }}>
          {/* top lip shadow strip */}
          <div style={{
            position: 'absolute',
            left: 0, right: 0, top: 0,
            height: '6px',
            background: '#0e1512',
            borderRadius: '0 0 4px 4px',
            zIndex: 2,
          }} />
          {/* .deck – keyboard surface with perspective */}
          <div style={{
            position: 'absolute',
            left: 0, right: 0, top: 0,
            height: '160px',
            transformOrigin: 'top',
            transform: 'perspective(900px) rotateX(66deg)',
            backgroundColor: '#2b3833',
            backgroundImage: 'linear-gradient(90deg, #141c18 3px, transparent 3px), linear-gradient(#141c18 4px, transparent 4px), linear-gradient(#34443d, #26322d)',
            backgroundSize: '4.2% 15%, 100% 15%, 100% 100%',
            backgroundPosition: '2% 8%, 0 8%, 0 0',
            borderRadius: '0 0 18px 18px',
            boxShadow: '0 14px 28px rgba(0,0,0,0.6), inset 0 -3px 0 #3d4f47',
          }}>
            {/* trackpad */}
            <div style={{
              position: 'absolute',
              left: '34%',
              width: '32%',
              bottom: '7%',
              height: '26%',
              background: '#202b26',
              border: '1px solid #46594f',
              borderRadius: '6px',
            }} />
          </div>
        </div>
      )}

      {/* Screen tabs – only in full size, only if multiple screens */}
      {!isThumb && screens.length > 1 && (
        <div style={{
          display: 'flex',
          gap: '6px',
          flexWrap: 'wrap',
          marginTop: '34px',
          justifyContent: 'center',
        }}>
          {screens.map((screen, i) => (
            <button
              key={screen.src}
              onClick={() => onScreenChange?.(i)}
              style={{
                background: i === activeIndex ? 'var(--ac)' : 'none',
                border: `1px solid ${i === activeIndex ? 'var(--ac)' : 'var(--line)'}`,
                color: i === activeIndex ? 'var(--onac)' : 'var(--mu)',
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
        </div>
      )}
    </div>
  );
};

export default LaptopMockup;
