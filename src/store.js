import { configureStore } from "@reduxjs/toolkit";

import tasksReducer from "./slices/Taskslices";

const store = configureStore({
  reducer: {
    tasks: tasksReducer,
  },
});

export default store;
