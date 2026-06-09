import React,{useState,useEffect,useRef} from 'react'

export default function UseRefHook() {

    const imgRef = useRef();
    const[imgURL, setImgURL] = useState("");
    const[newProfile, setNewProfile] = useState(true);

    const[like, setLike] = useState(0);
    const[liked, setLiked] = useState(false);

    const[comment, setComment] = useState("");
    const[comments, setComments] = useState([]);

    const handleImage =(e)=>{
        const file = e.target.files[0];
        if(file){
            const preview = URL.createObjectURL(file);
            setImgURL(preview);
            setNewProfile(false);
        }
    }

    const handleLike = () =>{
        if(!liked){
            setLike(like + 1);
            setLiked(true);
        }
        else{
            setLike(like - 1);
            setLiked(false);
        }
    }

    const handleComment = () => {
        if(comment.trim() === "") {
            return;
        }
        setComments([...comments, comment]);
        setcomment("");
    }
  return (
    <div className='container'>
        <div className='card'>
            <h1>Profile </h1>
            <input
             type="file"
             accept='image/*'
             hidden
             ref={imgRef}
             onChange={handleImage}
             />
             {
              newProfile ? ( 
              <div className="upload-box" 
              onClick={() => imgRef.current.click()} > 
              Upload Profile Image </div>
             ) : ( 
             <img src={imgURL}
             alt="profile" 
             className="profile-img"
             onClick={() => imgRef.current.click()} 
               />
                )
                 }

                 <div className="like-section"> 
                 <button className={liked ? "liked-btn" : "like-btn"}
                 onClick={handleLike}
                 >
                 ❤️ Like 
                 </button> <p>{like} Likes</p>
                  </div>

               <div className="comment-section"> 
                <input
                 type="text" 
                 placeholder="Enter Comment"
                 value={comment}
                 onChange={(e) => setComment(e.target.value)}
                /> 
                <button onClick={handleComment}> Add Comment </button>
                 </div>
                 <div className="comments-list">
                 { comments.map((item, index) => 
                   ( <p key={index} className="comment"> {item} </p> 

                    ))
          } 
 </div>
        </div>
      
    </div>
  )
}
