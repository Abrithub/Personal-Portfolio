import React, { useEffect } from 'react';

const CaseStudySafespeak = ({ onClose }) => {
  useEffect(() => {
    // Open the case study in a new tab
    window.open('/safespeak-case-study.html', '_blank');
    // Close the modal immediately
    onClose();
  }, [onClose]);

  // TODO: Convert this to inline React component like CaseStudyTesfa
  return null;
};

export default CaseStudySafespeak;
