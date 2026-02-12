import React,{useRef} from 'react'

const WebCam = () => {
    const UseRef=useRef();

    async function camera(){
         const s= await navigator.mediaDevices.getUserMedia({video : true});
         UseRef.current.srcObject=s;

         
    }
  return (
   <>
    <video ref={UseRef} autoPlay width="300px"/>
    <button className='btn' onClick={camera}></button>
    </>
  )
}

export default WebCam  

