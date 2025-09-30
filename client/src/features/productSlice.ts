import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API = "http://localhost:3000/products";
const CLOUDINARY_URL = "https://api.cloudinary.com/v1_1/dll6mpwhk/image/upload";
const UPLOAD_PRESET = "ex_react";

export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
}

interface ProductState {
  status: "idle" | "pending" | "fulfilled" | "rejected";
  products: Product[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  error: any;
}

const initialState: ProductState = {
  status: "idle",
  products: [],
  error: null,
};

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get(API);
      return res.data;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      return rejectWithValue(error.message || "Lỗi tải sản phẩm");
    }
  }
);

export const addProduct = createAsyncThunk(
  "products/addProduct",
  async (
    data: { name: string; price: number; description: string; imageFile: File },
    { rejectWithValue }
  ) => {
    try {
      const formData = new FormData();
      formData.append("file", data.imageFile);
      formData.append("upload_preset", UPLOAD_PRESET);

      const uploadRes = await axios.post(CLOUDINARY_URL, formData);
      const imageUrl = uploadRes.data.secure_url;

      const newProduct = {
        name: data.name,
        price: data.price,
        description: data.description,
        imageUrl,
      };
      const res = await axios.post(API, newProduct);
      return res.data;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      return rejectWithValue(error.message || "Thêm sản phẩm thất bại");
    }
  }
);

export const deleteProduct = createAsyncThunk(
  "products/deleteProduct",
  async (id: number, { rejectWithValue }) => {
    try {
      await axios.delete(`${API}/${id}`);
      return id;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      return rejectWithValue(error.message || "Xóa thất bại");
    }
  }
);

export const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fetch
      .addCase(fetchProducts.pending, (state) => {
        state.status = "pending";
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "fulfilled";
        state.products = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "rejected";
        state.error = action.payload;
      })

      // add
      .addCase(addProduct.fulfilled, (state, action) => {
        state.products.push(action.payload);
      })

      // delete
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.products = state.products.filter((p) => p.id !== action.payload);
      });
  },
});

export default productSlice.reducer;
