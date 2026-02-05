import {createSlice,createAsyncThunk} from '@reduxjs/toolkit';
import axios from 'axios';

const initialState={ 
    loading:false, 
    articles:[], 
    error:''
} 
const fetchArticles = createAsyncThunk('articles/fetchArticles', ()=>{ 
    return axios.get('https://jsonplaceholder.typicode.com/posts') 
    .then(response=>response.data) 
})

const ArticleSlice = createSlice({
    name: 'articles',
    initialState: initialState,
    reducers: {
        addArticle: (state, action) => {
            state.articles.push(action.payload);
        },
        removeArticle: (state, action) => {
            state.articles = state.articles.filter(article => article.id !== action.payload);
        },
        updateArticle: (state, action) => {
            const index = state.articles.findIndex(article => article.id === action.payload.id);
            if (index !== -1) {
                state.articles[index] = action.payload;
            }
        },
        setArticles(state, action) {
            state.articles = action.payload;
        }
    },
    extraReducers: (builder) => {
        builder
        .addCase(fetchArticles.pending, (state) => {
            state.loading = true;
        })
        .addCase(fetchArticles.fulfilled, (state, action) => {
            state.loading = false;
            state.articles = action.payload;
            state.error = '';
        })
        .addCase(fetchArticles.rejected, (state, action) => {
            state.loading = false;
            state.articles = [];
            state.error = action.error.message;
        });
    }
});
export const { setArticles, addArticle, updateArticle, removeArticle } = ArticleSlice.actions;
export default ArticleSlice.reducer;
export { fetchArticles };