let ListComment = ({ listcom }) => {

    return (
        <ul className="list-group list-group-flush">
            {listcom.map((comment) => (
                <li className="list-group-item" key={comment.id}>
                    {comment.text}
                </li>
            ))}
        </ul>
    );

};

export default ListComment;