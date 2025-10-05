import { configureStore } from "@reduxjs/toolkit";
import authSliceReducer from './Slices/AuthSlice.js'
import courseSliceReducer from './Slices/CourseSlice.js';
import lectureSliceReducer from './Slices/LectureSlice';
const store=configureStore({
    reducer:{
        auth: authSliceReducer,
        course: courseSliceReducer,
        lecture: lectureSliceReducer
    },
    devTools:true,

});

export default store;