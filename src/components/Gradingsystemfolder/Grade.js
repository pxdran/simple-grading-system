
import { useState } from 'react'

//STYLE
import './Grade.css'


const Grade = () => {
  
  const [isMath, setIsMath] = useState("");
  const [isEnglish, setIsEnglish] = useState("");
  const [isScience, setIsScience] = useState("");
  const [isFilipino, setIsFilipino] = useState("");
  const [isPe, setIsPe] = useState("");
  const [isResult, setIsResult] = useState("");
  const [isMessageResult, setIsMessageResult] = useState("");
  
  const computeBtn = () => {
    let total = (Number(isMath) + Number(isEnglish) + Number(isScience) + Number(isFilipino) + Number(isPe)) / 5;
  
    if(total > 100 || total < 0){
      setIsResult(total.toFixed(2))
      setIsMessageResult("Invalid grade")
    }else if(total >= 95){
      setIsResult(` ${total.toFixed(2)}`)
      setIsMessageResult("Excellent")
    }else if(total >= 90){
      setIsResult(` ${total.toFixed(2)}`)
      setIsMessageResult("Very good")
    }else if(total >= 80){
      setIsResult(` ${total.toFixed(2)}`)
      setIsMessageResult("Good")
    }else if(total >= 75){
      setIsResult(`${total.toFixed(2)}`)
      setIsMessageResult("Passed")
    }else{
      setIsResult(total.toFixed(2))
      setIsMessageResult("BONAK HAHAHAHA")
    }
    
    if(isMath === "" || isEnglish === "" || isScience === "" || isFilipino === "" || 
      isPe === ""){
        setIsResult("")
        setIsMessageResult("Please enter your grade first");
      return;
    }
  }
  
  const resetBtn = () => {
    setIsMath("")
    setIsEnglish("")
    setIsScience("")
    setIsFilipino("")
    setIsPe("")
    setIsResult("")
    setIsMessageResult("")
}
  
  return (
    <div className="parent-container">
      <div className="header-container">
        <h1 className="header-h1">GRADING SYSTEM
        </h1>
      </div>
      <div className="child-container">
        <div className="math-label-container">
          <label className="math-label">Math</label>
        </div>
        <div className="math-input-container">
          <input className="math-input"
            placeholder="Enter your grade"
            type="number"
            value={isMath}
            onChange={(prev) => setIsMath(prev.target.value)}
          />
        </div>
        <div className="english-label-container">
          <label className="english-label">English </label>
        </div>
        <div className="english-input-container">
          <input className="english-input"
            placeholder="Enter your grade"
            type="number"
            value={isEnglish}
            onChange={(prev) => setIsEnglish(prev.target.value)}
          />
        </div>
        <div className="science-label-container">
          <label className="science-label">Science </label>
        </div>
        <div className="science-input-container">
          <input className="science-input"
            placeholder="Enter your grade"
            type="number"
            value={isScience}
            onChange={(prev) => setIsScience(prev.target.value)}
          />
        </div>
        <div className="filipino-label-container">
          <label className="filipino-label">Filipino </label>
        </div>
        <div className="filipino-input-container">
          <input className="filipino-input"
            placeholder="Enter your grade"
            type="number"
            value={isFilipino}
            onChange={(prev) => setIsFilipino(prev.target.value)}
          />
        </div>
        <div className="pe-label-container">
          <label className="pe-label">PE </label>
        </div>
        <div className="pe-input-container">
          <input className="pe-input"
            placeholder="Enter your grade"
            type="number"
            value={isPe}
            onChange={(prev) => setIsPe(prev.target.value)}
          />
        </div>
        <div className="gwa-container">
          <p className="gwaP">GWA: <span className="gwa-span">{isResult}</span></p>
        </div>
        <div className="message-container">
          <p className="messageP">Message: <span className="message-span">{isMessageResult}</span></p>
        </div>
        <div className="btn-container">
          <button className="resetBtn" onClick={resetBtn}>Reset</button>
          <button className="computeBtn" onClick={computeBtn}>Compute</button>
        </div>
      </div>
      <div className="footer-container">
        <p className="footer-p">Developed by: <span className="footer-span"> Endrian Maglasang</span></p>
      </div>
    </div>
  )
}

export default Grade