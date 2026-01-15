import React from 'react'

export default function Button(props) {
    const { clsName = "btn btn-primary my-3 mx-1", btnText = "defaultText" } = props;
    return (
        <button type="button" className={clsName} onClick={props.onClick}> {btnText} </button>
    )
}
