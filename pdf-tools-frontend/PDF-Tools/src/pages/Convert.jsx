import React from 'react'
import CustomPage from "../component/Common/CustomPage"
import { useNavigate } from 'react-router-dom'

const Convert = () => {
  const navigate = useNavigate();

  return (
    <div>
      <CustomPage 
        title={"Convert"} 
        description={"Switch between PDF and Word effortlessly with the simplest file converter."} 
        buttonText={"From Word To PDF "} 
        secondButtonText={"From PDF To Word"}
        thirdButtonText={"From PDF To Image"}
        fourthButtonText={"From Image To PDF"}
        onButtonClick={() => navigate('/conversionToPDF')}
        onSecondButtonClick={() => navigate('/conversionToWord')}
        onthirdButtonClick={() => navigate ('/comingsoon')}
        onfourthButtonClick={() => navigate('/comingsoon')}
    
      />
    </div>
  )
}
    {/*onthirdButtonClick={() => navigate('')}
        onfourthButtonClick={() => navigate('')}*/}

export default Convert;
