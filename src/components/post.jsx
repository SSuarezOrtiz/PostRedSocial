import { useState , useEffect} from "react";
import CommentForm from "./commentform.jsx";
import ListComment from "./listcomment.jsx";

let Post = () => {
    let [likes, setLikes] = useState(0);
    
    let [btncomments, setbtncomments] = useState(false);
    let isShowComments = () => setbtncomments(!btncomments);
    let listcom = [
        { id: 1, text: "¡Excelente post!" },
        { id: 2, text: "Muy informativo" }

    ];
    

    let [newComment, setNewComment] = useState("");
    let getcommentData  = (comentario) => {
        setNewComment(comentario);
       
    };
    
    let [listComments, setListComments] = useState(listcom);
    useEffect(() => {if (newComment) {
        setListComments([...listComments, { id: listComments.length + 1, text: newComment }]);
    }
    }, [newComment]);
    


    return (
        
            <div className="card" style={{ width: '18rem' }}>
                
                    <div className="card-body">
                        <h5 className="card-title">Valorant Notices</h5>
                        <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                        <img src={"https://www.viaxesports.com/wp-content/uploads/2023/11/valorant-episode-7-act-3-new-agent-iso-all-abilities-explain_jycn.jpg"} className="card-img-top" alt="..."/>
                        
                    </div>
                    <ul className="list-group list-group-flush">
                        <li className="list-group-item d-flex justify-content-around "> 
                            <span>😊😂❤️ {likes}</span> 
                            <span>💬 {listComments.length}</span>
                        
                        </li>

                        <li className="list-group-item d-flex justify-content-around "> 
                            <button className="btn btn-secondary" onClick={() => setLikes(likes + 1)}>👍Like</button>
                            <button className="btn btn-secondary" onClick={isShowComments}>💬Comment</button>
                            
                        </li>
                    </ul>   

                    <div className="card-footer">
                        {btncomments && <CommentForm getcommentData = {getcommentData} />}
                    </div>
                    <ListComment listcom = {listComments} />
            </div>

        
    );

};

export default Post;