import { configureStore } from "@reduxjs/toolkit";
import { userProfileResource, type UserProfileDependencies } from "@/features/user-profile";

export function createAppStore(dependencies: UserProfileDependencies) {
  return configureStore({
    reducer: { [userProfileResource.name]: userProfileResource.reducer },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware({ thunk: { extraArgument: dependencies } }),
  });
}
