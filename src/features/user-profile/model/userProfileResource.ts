import { createAsyncResource } from "@/shared/lib";
import { loadProfile } from "./loadProfile";

export const userProfileResource = createAsyncResource({ name: "userProfile", loader: loadProfile });
