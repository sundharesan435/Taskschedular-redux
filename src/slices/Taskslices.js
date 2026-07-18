import { createSlice } from "@reduxjs/toolkit";
import React from "react";

const initialState = {
  tasksList: [],
  selectedTask: {},
};
const taskslices = createSlice({
  name: "tasksSlice",
  initialState,
  reducers: {
    addTaskToList: (state, action) => {
      const id = Math.random() * 100;
      let task = { ...action.payload, id };
      console.log("task", task);
      state.tasksList.push(task);
    },
    removeTaskFromList: (state, action) => {
      state.tasksList = state.tasksList.filter(
        (task) => task.id !== action.payload.id,
      );
    },
    updateTaskFromList: (state, action) => {
      state.tasksList = state.tasksList.map((task) =>
        task.id === action.payload.id ? action.payload : task,
      );
    },
    setSelectedTask: (state, action) => {
      state.selectedTask = action.payload;
    },
  },
});

export const {
  addTaskToList,
  removeTaskFromList,
  updateTaskFromList,
  setSelectedTask,
} = taskslices.actions;
export default taskslices.reducer;
