// store/store.ts
import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "../Features/Api/AuthApi";
import { menuItemApi } from "../Features/Api/MenuApi";
import { orderApi } from "../Features/Api/OrderApi";
import { profileApi } from "../Features/Api/userprofileApi";
import { userApi } from "../Features/Api/UserApi"; // ✅ ADD THIS IMPORT
import authSlice from "../Features/Slice/Authslice";
import ordersReducer from "../Features/Slice/Ordersslice";
import { adminApi } from '../Features/Api/AdminApi';

import storage from "redux-persist/lib/storage";
import { persistReducer, persistStore } from "redux-persist";

// Auth persist config
const authPersistConfig = {
  key: "auth",
  storage,
  whitelist: ["token", "isAuthenticated", "user"],
};

const persistedAuthReducer = persistReducer(authPersistConfig, authSlice);

export const store = configureStore({
  reducer: {
    [authApi.reducerPath]: authApi.reducer,
    [menuItemApi.reducerPath]: menuItemApi.reducer,
    [orderApi.reducerPath]: orderApi.reducer,
    [profileApi.reducerPath]: profileApi.reducer,
    [userApi.reducerPath]: userApi.reducer, // ✅ ADD THIS LINE
    [adminApi.reducerPath]: adminApi.reducer,
    authslice: persistedAuthReducer,
    orders: ordersReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(
      authApi.middleware,
      menuItemApi.middleware,
      orderApi.middleware,
      profileApi.middleware,
      userApi.middleware, // ✅ ADD THIS LINE
      adminApi.middleware
    ),
});

export const persistor = persistStore(store);
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;