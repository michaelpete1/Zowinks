import { ZOWKINS_API_BASE, ApiError } from "./zowkins-api";
import { BUSINESS_PHONE_E164 } from "./contact";

const SERVER_ZOWKINS_API_BASE =
  process.env.ZOWKINS_UPSTREAM_API_BASE || "https://zowkins-api-prod.netlify.app/v1";

export type App = {
  id?: string;
  slug?: string;
  createdAt?: string;
  updatedAt?: string;
  name: string;
  address: string;
  phoneNumber: string;
  whatsAppNumber: string;
  email: string;
  status: {
    portal: string;
  };
  description: string;
  ratings: number;
  heroImage?: string | any | null;
  heroImages?: Array<string | any>;
  images: Array<string | any>;
  branding: {
    logo: string;
    logoLight: string;
    logomark: string;
    logomarkLight: string;
  };
};

export type AppInput = App;

export type AppUpdate = Partial<AppInput>;

export type AppContactUpdate = Pick<AppInput, "address" | "phoneNumber" | "whatsAppNumber" | "email">;

export type AppSettings = App;

export type AppSettingsResponse = {
  app: App;
};

const fallback: App = {
  name: "Zowkins Enterprises Ltd",
  address: "Abuja",
  phoneNumber: BUSINESS_PHONE_E164,
  whatsAppNumber: BUSINESS_PHONE_E164,
  email: "contact@zowkins.com",
  status: {
    portal: "online",
  },
  description: "Business laptops, desktops, accessories, and IT procurement solutions for modern teams.",
  ratings: 5,
  images: ["/desktop.jpg"],
  branding: {
    logo: "/Backup_of_ZOWKINS%20LOGO%20BY%20ME.png",
    logoLight: "/Backup_of_ZOWKINS%20LOGO%20BY%20ME.png",
    logomark: "/icon.png",
    logomarkLight: "/icon.png",
  },
};


function normalizeApp(input: Partial<App> | null | undefined): App {
  const address = input?.address?.toLowerCase().includes("maputo")
    ? fallback.address
    : input?.address ?? fallback.address;

  return {
    ...fallback,
    ...(input ?? {}),
    name: fallback.name,
    address,
    status: {
      ...fallback.status,
      ...(input?.status ?? {}),
    },
    branding: {
      ...fallback.branding,
      ...(input?.branding ?? {}),
    },
    heroImages:
      Array.isArray(input?.heroImages) && input!.heroImages.length > 0
        ? input!.heroImages
        : undefined,
    images: Array.isArray(input?.images) && input!.images.length > 0 ? input!.images : fallback.images,
  };
}

const ALLOWED_API_HOSTS = new Set([
  "zowkins-api-prod.netlify.app",
  "zowkins-api.onrender.com",
]);

function getSafeApiBase(): string {
  const base = ZOWKINS_API_BASE.startsWith("http")
    ? ZOWKINS_API_BASE
    : SERVER_ZOWKINS_API_BASE;
  try {
    const { hostname } = new URL(base);
    if (
      !ALLOWED_API_HOSTS.has(hostname) &&
      hostname !== "localhost" &&
      hostname !== "127.0.0.1"
    ) {
      return "https://zowkins-api-prod.netlify.app/v1";
    }
  } catch {
    return "https://zowkins-api-prod.netlify.app/v1";
  }
  return base;
}

export async function getAppSettings() {
  try {
    const base = getSafeApiBase();

    const response = await fetch(`${base}/app`, {
      headers: {
        Accept: "application/json",
      },
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      throw new ApiError("Failed to load application settings", response.status);
    }

    const payload = (await response.json().catch(() => null));
    const appData = (payload?.app || payload);
    return { app: normalizeApp(appData ?? null) };
  } catch {
    return { app: fallback };
  }
}

export const defaultAppSettings = fallback;
