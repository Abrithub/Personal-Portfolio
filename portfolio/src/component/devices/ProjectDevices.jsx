import React from 'react';
import LaptopMockup from './LaptopMockup';
import PhoneMockup from './PhoneMockup';
import DesktopSetup from './DesktopSetup';

/**
 * ProjectDevices – dispatcher.
 * Reads project.mockup and renders the correct device component.
 * Never uses project.type to choose the device.
 *
 * Props:
 *   project         – Project from projects.ts
 *   activeWeb       – number
 *   activeMobile    – number
 *   onWebChange     – (i) => void
 *   onMobileChange  – (i) => void
 *   size            – 'full' | 'thumb'
 */
const ProjectDevices = ({
  project,
  activeWeb = 0,
  activeMobile = 0,
  onWebChange,
  onMobileChange,
  size = 'full',
  instant = false,
}) => {
  if (!project) return null;

  const webScreens    = project.screens?.web    ?? [];
  const mobileScreens = project.screens?.mobile ?? [];

  let urlLabel = '';
  try {
    if (project.links?.demo) {
      urlLabel = new URL(project.links.demo).hostname;
    }
  } catch {
    urlLabel = '';
  }

  if (project.mockup === 'desk-setup') {
    return (
      <DesktopSetup
        webScreens={webScreens}
        mobileScreens={mobileScreens}
        activeWeb={activeWeb}
        activeMobile={activeMobile}
        onWebChange={onWebChange}
        onMobileChange={onMobileChange}
        size={size}
        instant={instant}
      />
    );
  }

  if (project.mockup === 'laptop') {
    return (
      <LaptopMockup
        screens={webScreens}
        urlLabel={urlLabel}
        activeIndex={activeWeb}
        onScreenChange={onWebChange}
        size={size}
        instant={instant}
      />
    );
  }

  if (project.mockup === 'phones') {
    const screens = mobileScreens.length > 0 ? mobileScreens : webScreens;
    return (
      <PhoneMockup
        screens={screens}
        activeA={activeWeb}
        activeB={activeMobile}
        onScreenChangeA={onWebChange}
        onScreenChangeB={onMobileChange}
        size={size}
        instant={instant}
      />
    );
  }

  return null;
};

export default ProjectDevices;
