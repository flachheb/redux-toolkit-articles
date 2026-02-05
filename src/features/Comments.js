import {createSlice,createAsyncThunk} from '@reduxjs/toolkit';
import axios from 'axios';

const initialState={ 
    loading:false, 
    comments:[], 
    error:'' 
} 
const fetchComments = createAsyncThunk('comments/fetchComments', ()=>{ 
    return axios.get('https://jsonplaceholder.typicode.com/comments') 
    .then(response=>response.data) 
})

const CommentSlice = createSlice({
    name: 'comments',
    initialState: initialState,
    reducers: {
        addComment: (state, action) => {
            state.comments.push(action.payload);
        },
        removeComment: (state, action) => {
            state.comments = state.comments.filter(comment => comment.id !== action.payload);
        },
        updateComment: (state, action) => {
            const index = state.comments.findIndex(comment => comment.id === action.payload.id);
            if (index !== -1) {
                state.comments[index] = action.payload;
            }
        },
        setComments(state, action) {
            state.comments = action.payload;
        }
    },
    extraReducers: (builder) => {
        builder
        .addCase(fetchComments.pending, (state) => {
            state.loading = true;
        })
        .addCase(fetchComments.fulfilled, (state, action) => {
            state.loading = false;
            state.comments = action.payload;
            state.error = '';
        })
        .addCase(fetchComments.rejected, (state, action) => {
            state.loading = false;
            state.comments = [];
            state.error = action.error.message;
        });
    }
});
export const { setComments, addComment, updateComment, removeComment } = CommentSlice.actions;
export default CommentSlice.reducer;
export { fetchComments };