import { useParams } from "react-router-dom"


const SingleComments = () => {
    const {id} = useParams();
    return <h1>Page Commentaires de l'Article Single {id}</h1>
}
export default SingleComments
