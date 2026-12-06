export function usePublicPath() {
  const { baseURL } = useRuntimeConfig().app;
  const prefix = baseURL.replace(/\/+$/, "");

  return (path: string) => `${prefix}/${path.replace(/^\/+/, "")}`;
}
