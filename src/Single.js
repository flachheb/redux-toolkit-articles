import { useSelector } from "react-redux";
import { useParams } from "react-router-dom"


const Single = () => {
    const {id} = useParams();
    const articles = useSelector(state => state.articles.articles);
    const article = articles[id - 1];
    
    return <article className="article-single">
        <h3>#{article.id}</h3>
        <h1>{article.title}</h1>
        <p>{article.body}</p>
        <p className="user">utilisateur : {article.userId}</p>
    </article>
}

export default Single