import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
export const getAllUsers = createAsyncThunk("getAllUsers", async () => {
  try {
    const res = await axios.get(
      "https://690065aaff8d792314b99ef0.mockapi.io/users/users"
    );
    return res.data;
  } catch (error) {
    console.log(error);
  }
});

export const addUser = createAsyncThunk("addUser", async (user) => {
  try {
    const res = await axios.post(
      "https://690065aaff8d792314b99ef0.mockapi.io/users/users" , user
    );
    return res.data;
  } catch (error) {
    console.log(error);
  }
});

export const deleteUser = createAsyncThunk("deleteUser", async (id) => {
  try {
    const res = await axios.delete(
     `https://690065aaff8d792314b99ef0.mockapi.io/users/users/${id}`
    );
    return id;
  } catch (error) {
    console.log(error);
  }
});

export const getSingleUser = createAsyncThunk("getSingleUser", async (id) => {
  try {
    const res = await axios.get(
     `https://690065aaff8d792314b99ef0.mockapi.io/users/users/${id}`
    );
    return res.data;
  } catch (error) {
    console.log(error);
  }
});

export const editUser = createAsyncThunk("editUser", async (user) => {
  try {
    const res = await axios.put(
     `https://690065aaff8d792314b99ef0.mockapi.io/users/users/${user.id}`,user
    );
    return user;
  } catch (error) {
    console.log(error);
  }
});


export const UserSlice = createSlice({
  name: "UserSlice",
  initialState: {
    userList: [],
    user: {
      name: "",
      age: "",
      address: "",
      email: "",
      image: "",
    },
    isLoading: false,
    show: false,
    checkForm: "Add",
  },
  reducers: {
    handleShow: (state, action) => {
      state.show = true;
    },
    handleClose: (state, action) => {
      state.show = false;
    },
    handleCheckForm: (state, action) => {
      state.checkForm = action.payload
    },
    handleUser: (state, action) => {
      state.user = { ...state.user, ...action.payload };
    },
    handleClearForm:(state,action)=>{
        state.user = {
      name: "",
      age: "",
      address: "",
      email: "",
      image: "",
    }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAllUsers.pending, (state, action) => {
        state.isLoading = true;
      })
      .addCase(getAllUsers.fulfilled, (state, action) => {
        state.isLoading = false;
        state.userList = action.payload;
      }).addCase(addUser.fulfilled,(state,action)=>{
        state.userList = [...state.userList,action.payload]
      }).addCase(deleteUser.fulfilled,(state,action)=>{
        state.userList = state.userList.filter((elm)=> elm.id!= action.payload)
      }).addCase(getSingleUser.fulfilled,(state,action)=>{
        state.user = action.payload
      }).addCase(editUser.fulfilled,(state,action)=>{
        let index = state.userList.findIndex((elm)=>elm.id == action.payload.id)
        state.userList[index] = action.payload
      });
  },
});
export const { handleClose, handleShow, handleCheckForm, handleUser,handleClearForm } =
  UserSlice.actions;
export default UserSlice.reducer;
