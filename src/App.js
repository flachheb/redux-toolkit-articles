import logo from './logo.svg';
import './App.css';
import ArticlesApp from './ArticlesApp';
import CommentsApp from './CommentsApp';
import { Link, Route, Routes } from 'react-router-dom';
import Single from './Single';
import SingleComments from './SingleComments';

function App() {
  return (
    <>
      <nav className='menu-principal'>
        <ul>
          <li><Link to="/posts" >Articles</Link></li>
          <li><Link to="/comments" >Commentaires</Link></li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<ArticlesApp />} />
        <Route path="/posts" element={<ArticlesApp />} />
        <Route path="/comments" element={<CommentsApp />} />
        <Route path="/single/:id" element={<Single />} />
        <Route path="/single/comments/:id" element={<SingleComments />} />
      </Routes>
    </>
  );
}

export default App;
