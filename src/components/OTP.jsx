import React, { useState,useRef, useEffect } from "react";

const otp_digits_count=5;

function OTP(){
    const [inputArr,setInputArr]=useState(new Array(otp_digits_count).fill(""));
    const refArr=useRef([]);
    useEffect(()=>{
        refArr.current[0]?.focus();
    },[])
    const handleOnChange=(value,index)=>{
        if(isNaN(value)) return
        const newValue=value.trim();
        const newArr=[...inputArr];
        newArr[index]=newValue.slice(-1);
        setInputArr(newArr);
        newValue && refArr.current[index+1]?.focus();

    }

    const handleOnKeyDown=(e,index)=>{
        if(!e.target.value && e.key==="Backspace"){
            refArr.current[index-1].focus();

        }

    }
    return(
        <div className="text-center">
            {
            inputArr.map((input,index) => {
                return  <input key={index} type='text' value={inputArr[index]} className="border border-gray-500 rounded-sm h-12 w-12 text-xl m-2 text-center" 
                ref={(input)=>(refArr.current[index]=input)} 
                onChange={(e)=>handleOnChange(e.target.value,index)} onKeyDown={(e)=>handleOnKeyDown(e,index)}/>
            })
        }
        </div>
    )

}
export default OTP;