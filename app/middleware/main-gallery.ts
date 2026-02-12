import { pb } from "#imports";

export default defineNuxtRouteMiddleware(async () => {
  if (!pb.authStore.isValid) {
    return navigateTo("/auth");
  }

  const { modules, refreshModules } = useModules();
  await refreshModules(true);

  const gallery = modules.value.find((module) => module.slug === "gallery");
  const merch = modules.value.find((module) => module.slug === "merch");
  const galleryOrMerchMain = !!(gallery?.installed && gallery?.isMain) || !!(merch?.installed && merch?.isMain);
  if (!galleryOrMerchMain) {
    return navigateTo("/");
  }
});
