import { useCallback, useEffect, useState } from "react";
import type { ThunkDispatch, UnknownAction } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import type { UserProfileDependencies } from "./loadProfile";
import { userProfileResource } from "./userProfileResource";

type ProfileDispatch = ThunkDispatch<unknown, UserProfileDependencies, UnknownAction>;

/**
 * Único orquestador de la carga del perfil. Cada búsqueda cancela la anterior.
 */
export function useUserProfile(initialQuery: string) {
  const dispatch = useDispatch<ProfileDispatch>();
  const state = useSelector(userProfileResource.selectState);
  // Un objeto nuevo por búsqueda permite repetir la misma consulta.
  const [request, setRequest] = useState({ query: initialQuery });

  useEffect(() => {
    const pending = dispatch(userProfileResource.load(request.query));
    return () => pending.abort();
  }, [dispatch, request]);

  const search = useCallback((query: string) => setRequest({ query }), []);
  const retry = useCallback(() => setRequest(({ query }) => ({ query })), []);

  return {
    query: request.query,
    status: state.status,
    profile: state.data,
    error: state.error,
    search,
    retry,
  };
}
