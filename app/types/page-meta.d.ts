declare module "#app" {
  interface PageMeta {
    /** The home page sets its own top spacing instead of the inner-page padding */
    landing?: boolean;
  }
}

declare module "vue-router" {
  interface RouteMeta {
    landing?: boolean;
  }
}

export {};
