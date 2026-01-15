import React, { useState } from 'react'
import Button from './Button';

export default function TextForm(props) {
    // const { text = "Enter text here!" } = props; //setting default value using destructuring
    const [text, setText] = useState(""); //setting default value using useState hook

    const handleOnChange = (event) => {
        setText(event.target.value);
    }
    const clearText = () => {
        setText("");
    }
    const convertToUpperCase = () => {
        // setText(prev => prev.toUpperCase());
        setText(text.toUpperCase());
    }
    return (
        <div className="form-group">
            <label htmlFor="exampleFormControlTextarea1">[ {props.lblTitle}]</label>
            <textarea className="form-control" id="exampleFormControlTextarea1" rows="9" value={text} onChange={handleOnChange}
            // onChange={(e) => { setText(e.target.value) }}
            ></textarea>
            <Button onClick={clearText} btnText="Clear Text" />
            <Button onClick={convertToUpperCase} btnText="Covert to Uppercase" />
            <p>Your text summary : {text.split(" ").length} words and {text.length} characters</p>
            <p> {text}</p>
        </div>
    )
}
