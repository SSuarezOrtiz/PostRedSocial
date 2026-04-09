import { useState } from "react";



let CommentForm = ({ getcommentData }) => {

    let [comentario, setComentario] = useState("");
    let getcomment = (e)=> {
        setComentario(e.target.value);

    }
    return (
        <div className="comentarios">
            <textarea 
            className="form-control"
            placeholder="comenta algo../"
            value={comentario}
            onChange={getcomment}>

            </textarea>
            <br />
            <button className="btn btn-secondary"
            onClick={() => getcommentData(comentario)}>
                comentar
            </button>
        </div>
    );

};

export default CommentForm;