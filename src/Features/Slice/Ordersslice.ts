import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit"; // ✅ type-only import
import type { RootState } from "../../store/store"; // ✅ type-only import

// Define order type
export type Order = {   // ✅ type-only export
  order_id: number;
  restaurant_name: string;
  menu_item_name: string;
  total_amount: number;
  status: string;
  created_at: string;
};

// Async thunk to fetch user orders
export const fetchUserOrders = createAsyncThunk<Order[], number>(
  "orders/fetchUserOrders",
  async (user_id, thunkAPI) => {
    const response = await fetch(`/api/orders/user/${user_id}`);
    if (!response.ok) throw new Error("Failed to fetch orders");
    return (await response.json()) as Order[];
  }
);

interface OrdersState {
  orders: Order[];
  loading: boolean;
  error: string | null;
}

const initialState: OrdersState = {
  orders: [],
  loading: false,
  error: null,
};

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserOrders.fulfilled, (state, action: PayloadAction<Order[]>) => {
        state.loading = false;
        state.orders = action.payload;
      })
      .addCase(fetchUserOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch orders";
      });
  },
});

export default ordersSlice.reducer;
export const selectOrders = (state: RootState) => state.orders;
