import React,{useState} from 'react'

export default function MiniChatApplication() {
    const[message, setMessage] = useState("");
    const[messages, setMessages] = useState([]);

    const handleMessage = ()=>{
        if(message.trim() === ""){
            return;
        }
        setMessages([...messages, message]);
        setMessage("");
    }
  return (
    <div className='container'>
        <div className='chat-box'>
            <h1>Mini Chat Application</h1>

            <div className='input-section'>
                <input 
                type="text"
                placeholder='Type your message...'
                value={message}
                onChange={(e)=>setMessage(e.target.value)}
                />

                <button onClick={handleMessage}>Send Message</button>
            </div>

            <div className='message-container'>
                {
                    messages.map((item, index) =>(
                       <div className='message' key={index}>{item}</div> 
                    ))
                }
            </div>


        </div>
      
    </div>
  )
}
