import { useDispatch, useSelector } from 'react-redux';
import { addComment, fetchComments } from './features/Comments';
import { Link } from 'react-router-dom';

// Component
function CommentsApp() {

    const articles = useSelector(state => state.articles.articles);
    const comments = useSelector(state => state.comments.comments);
    const loading = useSelector(state => state.comments.loading);
    const error = useSelector(state => state.comments.error);

    console.log(comments);
    
    const dispatch = useDispatch();

    const handleAddComment = (e) => {
        e.preventDefault();
        dispatch(addComment({
            id: Date.now(),
            name: e.target.name.value,
            body: e.target.body.value,
            postId: e.target.postId.value,
        }));

        e.target.name.value = '';
        e.target.body.value = '';

    };

    return (
            <div>
                <h1 className='header-page'>Commentaires</h1>
                {loading && <h1>chargement...</h1>} 
                {(!loading && comments.length>0) && 
                    <div className='wrap-items'>
                        <form onSubmit={handleAddComment}>
                            <input name='name' placeholder='Title'></input>
                            <select name="postId">
                                {articles.map(article=>
                                    <option key={article.id} value={article.id}>
                                        {article.title}
                                    </option>
                                )}
                            </select>
                            <textarea rows="5" name='body' placeholder='body'></textarea>
                            <button >Ajouter un commentaire</button>
                        </form>
                        {comments.map(comment=>
                            <article key={comment.id}>
                                <h3>{comment.name}</h3>
                                <p>{comment.body}</p>
                                <div className='action-button'>
                                    <Link to={`/comment/delete/${comment.id}`}>Supprimer</Link>
                                </div>
                            </article>
                        )} 
                    </div>
                } 
                { (!loading && error) && <p style={{color:'red'}}>{error}</p>}
            </div>
    );
}

export default CommentsApp;