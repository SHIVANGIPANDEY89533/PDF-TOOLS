import React from 'react'
import CustomPage from "../component/Common/CustomPage"
import { useNavigate } from 'react-router-dom'

const LockAndUnlock = () => {
  const navigate = useNavigate();

  // onClick handlers for both buttons
  const handleLockClick = () => {
    navigate("/lockingPDF");
  };

  const handleUnlockClick = () => {
    navigate("/unlockPDF");
  };

  return (
    <div>
      <CustomPage 
        title="Convert"
        description="Switch between PDF and Word effortlessly with the simplest file converter."
        buttonText="Lock Your PDF"
        secondButtonText="Unlock PDF"
        onButtonClick={handleLockClick}
        onSecondButtonClick={handleUnlockClick}
      />
    </div>
  );
}

export default LockAndUnlock
