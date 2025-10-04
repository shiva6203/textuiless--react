//import React from 'react'
import React,{useState} from 'react';

export default function Textform(props) {
    const handleUpClick= ()=>{
        console.log("Uppercase was clicked");
        let newText=text.toUpperCase();
        settext(newText)
        props.showAlert("Converted to Uppercase","success");
    }
    const handleLoClick= ()=>{
        console.log("Lowercase was clicked");
        let newText=text.toLowerCase();
        settext(newText)
        props.showAlert("Converted to LowerCase","success");
    }
    const handleClearClick= ()=>{
        console.log("cleartext");
        let newText=''
        settext(newText)
        props.showAlert("Text Cleared","success");
    }
     const handleOnChange= (event)=>{
        console.log("On changed");
        settext(event.target.value);
    }
     const [text, settext] = useState('');
  return (
    <>
    <div className='container' style={{ color: props.mode === 'light' ? 'black' : 'white' }}>
         <h1>{props.Heading}</h1>
<div className="mb-3">
  <textarea className="form-control"  value={text} onChange={handleOnChange} style={{backgroundColor:props.mode==='light'?'white':'gray'}} id="myBox" rows="8"></textarea>
</div>
<button className="btn btn-success mx-1" onClick={handleUpClick}>convert to Uppercase</button>
<button className="btn btn-success mx-1" onClick={handleLoClick}>convert to Lowercase</button>
<button className="btn btn-success mx-1" onClick={handleClearClick}>ClearText</button>
    </div>
    <div className="container my-2" style={{ color: props.mode === 'light' ? 'black' : 'white' }}>
        <h1>Your text summary</h1>
        <p>{text.split(" ").length} words and {text.length} characters</p>
        <p>{0.008*text.split(" ").length} minutestoread</p>
        <h3>preview</h3>
        <p>{text.length>0?text:"enter something to preview here"}</p>
    </div>
    </>
  )
}
