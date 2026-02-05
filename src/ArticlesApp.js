import { useDispatch, useSelector } from 'react-redux';
import { addArticle, fetchArticles, setArticles } from './features/Articles';
import { Link } from 'react-router-dom';
import { useState } from 'react';

// Component
function ArticlesApp() {

    let articles = useSelector(state => state.articles.articles);
    const loading = useSelector(state => state.articles.loading);
    const error = useSelector(state => state.articles.error);

    const [search, setSearch] = useState('');
    const [user, setSelectUser] = useState(0);
    
    const dispatch = useDispatch();
    // dispatch(fetchArticles())

    const handleAddArticle = (e) => {
        e.preventDefault();
        dispatch(addArticle({
            id: Date.now(),
            title: e.target.title.value,
            body: e.target.body.value,
        }));

        e.target.title.value = '';
        e.target.body.value = '';

    };

    return (
            <div>
                <div className='header-page'>
                    <h1>Articles</h1>
                    <label>
                        Recherche 
                        <input type='search' value={search} onChange={(e)=>setSearch(e.target.value)} placeholder='Recherche' />
                    </label>
                    <label>
                        utilisateur
                        <select onChange={(e)=>setSelectUser(e.target.value)}>
                            <option key={0} value={0}>All</option>
                            {Array.from({length: 10}, (_, index) => (
                                <option key={index+1} value={index + 1}>{index + 1}</option>
                            ))}
                        </select>
                    </label>

                </div>
                
                <div className='content-page'> 
                    {loading && <h1>chargement...</h1>} 
                    {(!loading && articles.length>0) && 
                        <div className='wrap-items'> 
                            <form onSubmit={handleAddArticle}>
                                <input name='title' placeholder='Title'></input>
                                <textarea rows="5" name='body' placeholder='body'></textarea>
                                <button >Ajouter un article</button>
                            </form>
                            {articles.map(article=> {
                                    if (article.title.includes(search) && (article.userId == user || user == 0)) {
                                        return <article key={article.id}>
                                            <h3>{article.title}</h3>
                                            <p>{article.body}</p>
                                            <div className='action-button'>
                                                <Link to={`/single/${article.id}`}>Détails</Link>
                                                <Link to={`/single/comments/${article.id}`}>Commentaires</Link>
                                            </div>
                                        </article>
                                    }
                                } 
                            )} 
                        </div>
                    } 
                    { (!loading && error) && <h1 style={{color:'red'}}>{error}</h1>}
                </div>
            </div>
    );
}

export default ArticlesApp;