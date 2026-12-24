export const ZOWKINS_API_BASE = process.env.NEXT_PUBLIC_ZOWKINS_API_BASE || "/api/zowkins/v1";
const SERVER_ZOWKINS_API_BASE =
  process.env.ZOWKINS_UPSTREAM_API_BASE || "https://zowkins-api-prod.netlify.app/v1";

export type ApiImage = {
  url: string;
  key: string;
};

export type ProductRelation =
  | string
  | { id?: string; _id?: string; name?: string | null }
  | null
  | undefined;

export type ProductDetails = {
  id: string;
  name: string;
  slug: string;
  category: ProductRelation;
  subcategory: ProductRelation;
  image: ApiImage | null;
  images?: Array<string | ApiImage | Record<string, unknown>> | null;
  specs?: unknown;
  specifications?: unknown;
  price: number;
  description: string;
  visible: boolean;
  inStock: boolean;
  createdAt: string;
  updatedAt: string;
};

export type AdminProductStats = {
  total: number;
  visible: number;
  invisible: number;
  instock: number;
  outofstock: number;
  totalInventoryUnitCost: number;
};

export type AdminProductStatsResponse = {
  stats: AdminProductStats;
};

export type AdminProductInput = {
  name: string;
  slug?: string;
  category: string;
  subcategory: string;
  price: number;
  description: string;
  visible: boolean;
  inStock: boolean;
  files: File[];
  specs?: Record<string, unknown> | null;
};

export type DeliveryMethod = {
  id: string;
  _id?: string;
  name: string;
  fee: number;
  estimatedDeliveryTime: string;
  isActive: boolean;
  visibility: boolean;
};

export type AdminDeliveryMethodInput = {
  name: string;
  fee: number;
  estimatedDeliveryTime: string;
  isActive: boolean;
  visibility: boolean;
};

export type AdminCustomer = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  gender: "male" | "female" | "other" | string;
  status: "pending" | "active" | "inactive" | "waitlist" | string;
  isReferralPartner: boolean;
  referredBy: string | null;
  createdAt: string;
  updatedAt: string;
};

export type AdminCustomerStats = {
  totalUsers: number;
  activeUsers: number;
  inactiveUsers: number;
  pendingUsers: number;
};

export type AdminCustomerStatsResponse = {
  stats: AdminCustomerStats;
};

export type AdminCustomerUpdateInput = {
  firstName?: string;
  lastName?: string;
  status?: string;
  isReferralPartner?: boolean;
  email?: string;
  phoneNumber?: string;
};

export type CategorySubcategory = {
  id: string;
  name: string;
  slug: string;
  category: string;
  createdAt: string;
  updatedAt: string;
};

export type CategoryDetails = {
  id: string;
  name: string;
  description: string;
  slug: string;
  image: ApiImage | null;
  visible: boolean;
  subcategories: CategorySubcategory[];
  productsCount: number;
  createdAt: string;
  updatedAt: string;
};

export type AdminCategory = CategoryDetails;

export type AdminCategoryInput = {
  name: string;
  description: string;
  slug?: string;
  visible: boolean;
  subcategories: { name: string; _id?: string }[];
  files: File[];
};

export type CategoryListItem = CategoryDetails;

export type CategoryListResponse = {
  categories: CategoryListItem[];
  meta: {
    totalItems: number;
    itemCount: number;
    itemsPerPage: number;
    totalPages: number;
    currentPage: number;
  };
};

export type CategoryProductsResponse = {
  products: ProductDetails[];
  meta: {
    totalItems: number;
    itemCount: number;
    itemsPerPage: number;
    totalPages: number;
    currentPage: number;
  };
  maxPrice: number;
};

export type AdminUserProfile = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  status: string;
  role: string;
  gender: string;
  phoneNumber: string;
  avatar: ApiImage | null;
  createdAt: string;
  updatedAt: string;
};

export type AdminTeamMember = AdminUserProfile;

export type AdminTeamInviteInput = {
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  gender: string;
  phoneNumber?: string;
  dateOfBirth?: string;
};

export type AdminTeamUpdateInput = Partial<{
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  status: string;
  gender: string;
  phoneNumber: string;
}>;

export type AdminTeamAcceptInviteInput = {
  password: string;
};

export type PortalUser = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  gender: "male" | "female" | "other" | string;
  dateOfBirth: string;
  isEmailVerified: boolean;
  isReferralPartner: boolean;
  status: string;
  referredBy: string | null;
  deliveryAddresses: string[];
  createdAt: string;
  updatedAt: string;
};

export type PortalAuthUser = PortalUser;

export type PortalAuthResponse = {
  user: PortalAuthUser;
  accessToken: string;
};

export type PortalRefreshResponse = {
  accessToken: string;
};

export type PortalLogoutResponse = {
  message: string;
};

export type DeliveryAddress = {
  id: string;
  label: string;
  phoneNumber: string;
  street: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
};

type DeliveryAddressApiRecord = Omit<DeliveryAddress, "id"> & {
  id?: string | null;
  _id?: string | null;
};

export type PortalOrderItem = {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  amount: number;
};

export type PortalOrder = {
  id: string;
  orderNumber: string;
  customer: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
  };
  products: PortalOrderItem[];
  quoteDetails?: PortalQuoteDetails;
  transaction: {
    deliveryFee: number;
    totalAmount: number;
    subTotal: number;
  };
  deliveryAddress: DeliveryAddress | string;
  deliveryMethod:
    | {
        id: string;
        name: string;
        fee: number;
        estimatedDeliveryTime: string;
        isActive: boolean;
        visibility: boolean;
      }
    | string;
  orderStatus: string;
  paymentStatus: string;
  createdAt: string;
  updatedAt: string;
};

export type PortalOrderCustomerInput = {
  firstName: string;
  lastName: string;
  gender: "male" | "female";
  email: string;
  phoneNumber: string;
};

export type PortalOrderDeliveryAddressInput = {
  phoneNumber: string;
  street: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
};

export type PortalOrderStats = {
  totalOrders: number;
  processing: number;
  completed: number;
  cancelled: number;
  inTransit: number;
  totalSpent: number;
};

export type PortalOrderListResponse = {
  success: true;
  orders: PortalOrder[];
};

export type PortalCreateOrderResponse = {
  success: true;
  paymentLink: string;
};

export type PortalOrderDetailResponse = {
  success: true;
  order: PortalOrder;
};

export type PortalOrderStatsResponse = {
  success: true;
  stats: PortalOrderStats;
};

export type CreatePortalOrderInput = {
  customer: PortalOrderCustomerInput;
  callbackUrl?: string;
  generatePaymentLink?: boolean;
  from?: {
    email: string;
  };
  argument?: {
    from?: {
      email: string;
    };
  };
  items: Array<{ productId: string; quantity: number }>;
  deliveryAddress: PortalOrderDeliveryAddressInput;
  deliveryMethod: string;
};

export function normalizeOrderGender(value: string | null | undefined): "male" | "female" {
  return String(value || "")
    .trim()
    .toLowerCase() === "female"
    ? "female"
    : "male";
}

// Portal Quote Types
export type PortalQuoteItem = {
  name: string;
  quantity: number;
};

export type PortalQuoteDetails = {
  items: PortalQuoteItem[];
  note?: string;
  file?: {
    url: string;
    key: string;
  };
};

export type PortalOrderQuote = {
  id: string;
  orderNumber: string;
  customer: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
  };
  products: Array<{
    productId: string;
    productName: string;
    quantity: number;
    price: number;
    amount: number;
  }>;
  quoteDetails: PortalQuoteDetails;
  transaction: {
    deliveryFee: number;
    totalAmount: number;
    subTotal: number;
  };
  deliveryAddress: DeliveryAddress;
  deliveryMethod: DeliveryMethod;
  orderStatus: string;
  paymentStatus: string;
  createdAt: string;
  updatedAt: string;
};

export type PortalOrderQuoteResponse = {
  success: true;
  order: PortalOrderQuote;
};

export type AdminOrder = PortalOrder;

export type AdminOrderStatus = "processing" | "in-transit" | "cancelled" | "delivered";

export type AdminPaymentStatus = "pending" | "paid" | "failed" | "abandoned" | "reversed";

export type AdminOrderListResponse = {
  success: true;
  orders: AdminOrder[];
};

export type AdminOrderDetailResponse = {
  success: true;
  order: AdminOrder;
};

export type AdminOrderStats = {
  totalOrders: number;
  processing: number;
  delivered: number;
  cancelled: number;
  inTransit: number;
  totalRevenue: number;
};

export type AdminOrderStatsResponse = {
  success: true;
  stats: AdminOrderStats;
};

export type AdminOrderCreateInput = {
  customer: {
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
  };
  items: Array<{ productId: string; quantity: number }>;
  deliveryAddress: PortalOrderDeliveryAddressInput;
  deliveryMethod: string;
};

export type AdminOrderUpdateInput = {
  orderStatus?: AdminOrderStatus;
  paymentStatus?: AdminPaymentStatus;
};

export type AdminGeneratePaymentLinkInput = {
  callbackUrl?: string;
};

export type AdminGeneratePaymentLinkResponse = {
  success: true;
  paymentLink: string;
};

export type AdminOrderProductsUpdateInput = {
  products: AdminOrderProductUpdateItem[];
};

export type AdminOrderProductUpdateItem = {
  productId: string;
  quantity: number;
};

export type PortalCreateAccountInput = {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  password: string;
  gender: "male" | "female" | "other" | string;
  dateOfBirth?: string;
  referralCode?: string;
};

export type PortalEmailVerificationPending = {
  requiresEmailVerification: true;
  verificationToken: string;
  email: string;
  expiresInMinutes: number;
  resendAvailableInSeconds: number;
};

export type PortalVerifyEmailInput = {
  verificationToken: string;
  otp: string;
};

export type PortalResendOtpInput = {
  verificationToken: string;
};

export type PortalResendOtpResponse = {
  expiresInMinutes: number;
  resendAvailableInSeconds: number;
  resendsRemaining: number;
};

export type PortalLoginInput = {
  email: string;
  password: string;
};

export type PortalResetPasswordInput = {
  email: string;
};

export type PortalSetNewPasswordInput = {
  password: string;
};

export type AdminProfileUpdateInput = {
  firstName?: string;
  lastName?: string;
  gender?: string;
  phoneNumber?: string;
  dateOfBirth?: string;
  files?: File[];
};

export type AdminAuthUser = AdminUserProfile;

export type AdminAuthResponse = {
  user: AdminAuthUser;
  accessToken: string;
};

export type AdminRefreshResponse = {
  accessToken: string;
};

export type AdminLogoutResponse = {
  message: string;
};

export type AdminCreateAccountInput = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  status: string;
  role: string;
  gender: string;
  phoneNumber?: string;
};

export type AdminLoginInput = {
  email: string;
  password: string;
};

export type AdminResetPasswordInput = {
  email: string;
};

export type AdminSetNewPasswordInput = {
  password: string;
};

// App Settings Types
export type App = {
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
  heroImage: string | ApiImage | null;
  heroImages?: Array<string | ApiImage>;
  images: Array<string | ApiImage>;
  branding: {
    logo: string;
    logoLight: string;
    logomark: string;
    logomarkLight: string;
  };
};

export type AppInput = {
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
  heroImage?: string | ApiImage | null;
  heroImages?: Array<string | ApiImage>;
  images: Array<string | ApiImage>;
  branding: {
    logo: string;
    logoLight: string;
    logomark: string;
    logomarkLight: string;
  };
};

export type AppUpdate = Partial<{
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
  heroImage: string | null;
  heroImages?: string[];
  images: string[];
  branding: {
    logo: string;
    logoLight: string;
    logomark: string;
    logomarkLight: string;
  };
}>;

export type AppContactUpdate = {
  address?: string;
  phoneNumber?: string;
  whatsAppNumber?: string;
  email?: string;
};

export class ApiError extends Error {
  status: number;
  retryAfter?: number | null;
  rateLimit?: string | null;
  rateLimitPolicy?: string | null;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

const makeHeaders = (headers?: HeadersInit) => {
  const next = new Headers(headers);
  next.set("Accept", "application/json");

  const authorization = next.get("Authorization");
  if (authorization) {
    const token = authorization.replace(/^Bearer\s+/i, "").trim();
    if (token) {
      next.set("Authorization", `Bearer ${token}`);
    } else {
      next.delete("Authorization");
    }
  }

  return next;
};

let portalTokenRefreshInFlight: Promise<string | null> | null = null;
let adminTokenRefreshInFlight: Promise<string | null> | null = null;

async function refreshPortalAccessToken(): Promise<string | null> {
  if (typeof window === "undefined") return null;
  if (portalTokenRefreshInFlight) return portalTokenRefreshInFlight;

  portalTokenRefreshInFlight = (async () => {
    try {
      const response = await fetch(getApiRequestUrl("/portal/auth/refresh-tokens"), {
        method: "POST",
        credentials: "include",
        headers: makeHeaders(),
      });
      if (!response.ok) return null;

      const payload = (await response.json()) as PortalRefreshResponse;
      const token = payload?.accessToken;
      // Validate it looks like a JWT (three base64url segments) before storing
      if (!token || !/^[\w-]+\.[\w-]+\.[\w-]+$/.test(token)) return null;
      window.localStorage.setItem("portalToken", token);
      return token;
    } catch {
      return null;
    } finally {
      portalTokenRefreshInFlight = null;
    }
  })();

  return portalTokenRefreshInFlight;
}

async function refreshAdminAccessToken(): Promise<string | null> {
  if (typeof window === "undefined") return null;
  if (adminTokenRefreshInFlight) return adminTokenRefreshInFlight;

  adminTokenRefreshInFlight = (async () => {
    try {
      const response = await fetch(getApiRequestUrl("/admin/auth/refresh-tokens"), {
        method: "POST",
        credentials: "include",
        headers: makeHeaders(),
        cache: "no-store",
      });
      if (!response.ok) {
        console.warn("Admin access-token refresh failed:", response.status);
        return null;
      }

      const payload = (await response.json()) as AdminRefreshResponse;
      const token = payload?.accessToken;
      if (!token) {
        console.error("Admin access-token refresh returned no access token.");
        return null;
      }

      window.localStorage.setItem("zowkins-admin-access-token", token);
      window.dispatchEvent(
        new CustomEvent("admin-token-refreshed", { detail: token }),
      );
      return token;
    } catch (error) {
      console.error("Admin access-token refresh request failed:", error);
      return null;
    } finally {
      adminTokenRefreshInFlight = null;
    }
  })();

  return adminTokenRefreshInFlight;
}

const MONGO_OBJECT_ID_PATTERN = /^[0-9a-fA-F]{24}$/;

const normalizeDeliveryMethod = (method: DeliveryMethod): DeliveryMethod => ({
  ...method,
  id: MONGO_OBJECT_ID_PATTERN.test(method._id || "") ? method._id! : MONGO_OBJECT_ID_PATTERN.test(method.id) ? method.id : "",
});

const normalizeDeliveryMethods = (methods: DeliveryMethod[]) =>
  methods
    .map(normalizeDeliveryMethod)
    .filter((method) => Boolean(method.id));

type ApiEntityWithId = {
  id?: string;
  _id?: string;
};

const normalizeEntityId = <T extends ApiEntityWithId>(entity: T): T & { id: string } => {
  if (entity == null || typeof entity !== "object") {
    return { id: "" } as unknown as T & { id: string };
  }
  return {
    ...entity,
    id: MONGO_OBJECT_ID_PATTERN.test(entity._id || "")
      ? entity._id!
      : entity.id || "",
  };
};

const normalizeAdminTeamMember = (
  member: AdminTeamMember & { _id?: string },
): AdminTeamMember => normalizeEntityId(member);

const normalizeOrder = (order: PortalOrder & { _id?: string }): PortalOrder =>
  normalizeEntityId(order);

const normalizeOrders = (orders: (PortalOrder & { _id?: string })[]): PortalOrder[] =>
  (orders || [])
    .filter((order): order is PortalOrder & { _id?: string } => order != null)
    .map(normalizeOrder)
    .filter((order) => Boolean(order.id));

const normalizeProductImage = (product: {
  image?: unknown;
  images?: unknown;
}): ApiImage | null => {
  const primary = product.image;
  if (primary && typeof primary === "object" && typeof (primary as ApiImage).url === "string") {
    return primary as ApiImage;
  }

  if (Array.isArray(product.images)) {
    const firstImage = product.images.find(
      (image): image is ApiImage =>
        Boolean(image) &&
        typeof image === "object" &&
        typeof (image as ApiImage).url === "string" &&
        (image as ApiImage).url.trim().length > 0,
    );
    return firstImage || null;
  }

  return null;
};

const normalizeProduct = (product: ProductDetails & { _id?: string }): ProductDetails => {
  const normalized = normalizeEntityId(product);
  const specs =
    normalized.specs ??
    (normalized as ProductDetails).specifications ??
    (normalized as Record<string, unknown>).specifications;
  return {
    ...normalized,
    image: normalizeProductImage(normalized),
    images: Array.isArray(normalized.images) ? normalized.images : undefined,
    specs,
    specifications: (normalized as ProductDetails).specifications ?? specs,
  };
};

const normalizeProducts = (
  response: unknown,
): ProductDetails[] => {
  const products = Array.isArray(response)
    ? response
    : response &&
        typeof response === "object" &&
        Array.isArray((response as { products?: unknown[] }).products)
      ? (response as { products: unknown[] }).products
      : [];

  return products
    .map((product) =>
      product && typeof product === "object"
        ? normalizeProduct(product as ProductDetails & { _id?: string })
        : null,
    )
    .filter((product): product is ProductDetails => Boolean(product?.id));
};

// This test record is still present in the upstream catalogue. Keep it hidden
// from public pages until it has been unpublished in the backend.
const isPublicProduct = (product: ProductDetails) =>
  product.id !== "6ae0bf7a021d8230ca3f23cd";

const extractCategoryPayload = (
  response: unknown,
): (AdminCategory & { _id?: string }) | null => {
  if (!response || typeof response !== "object") return null;

  const candidate = response as Record<string, unknown>;
  const nested =
    candidate.category ??
    candidate.data ??
    candidate.item ??
    candidate.result ??
    candidate.categoryDetails ??
    candidate.categoryDetail;

  if (nested && typeof nested === "object") {
    return nested as AdminCategory & { _id?: string };
  }

  return candidate as AdminCategory & { _id?: string };
};

const normalizeCategory = (
  category: AdminCategory & { _id?: string },
): AdminCategory => normalizeEntityId(category);

const normalizeCategoryResponse = (response: unknown): AdminCategory | null => {
  const category = extractCategoryPayload(response);
  if (!category) return null;

  const normalized = normalizeCategory(category);
  return normalized.id ? normalized : null;
};

const normalizeCategories = (response: unknown): AdminCategory[] => {
  const categories = Array.isArray(response)
    ? response
    : response &&
        typeof response === "object" &&
        Array.isArray((response as { categories?: unknown[] }).categories)
      ? (response as { categories: unknown[] }).categories
      : [];

  return categories
    .map((category) =>
      category && typeof category === "object"
        ? normalizeCategory(category as AdminCategory & { _id?: string })
        : null,
    )
    .filter((category): category is AdminCategory => Boolean(category?.id));
};

const appendJsonPart = (formData: FormData, value: unknown) => {
  formData.append("data", JSON.stringify(value));
};

const appendFilesPart = (
  formData: FormData,
  files: File[] | File | null | undefined,
  fieldName = "files",
) => {
  const list = Array.isArray(files) ? files : files ? [files] : [];
  list.forEach((file) => {
    if (file) {
      formData.append(fieldName, file);
    }
  });
};

const getApiRequestUrl = (path: string) => {
  if (typeof window !== "undefined") {
    return `${ZOWKINS_API_BASE}${path}`;
  }

  const base = ZOWKINS_API_BASE.startsWith("http")
    ? ZOWKINS_API_BASE
    : SERVER_ZOWKINS_API_BASE;
  return new URL(`${base}${path}`, base).toString();
};

async function readApiError(response: Response) {
  const text = await response.text().catch(() => "");
  let payload = null;
  try { payload = text ? JSON.parse(text) : null; } catch {}
  const msg = Array.isArray(payload?.message) ? payload.message.join(", ") : payload?.message;

  // Prefer machine-provided message when available for validation/login flows
  if (response.status === 401) {
    if (typeof payload?.message === "string" && payload.message.trim()) {
      return payload.message;
    }
    return "Your session has expired. Please sign in again.";
  }

  if (response.status === 403) {
    if (payload?.requiresEmailVerification === true) {
      return payload.message || "Please verify your email to continue.";
    }
    return "You do not have permission to perform this action.";
  }

  if (response.status === 404) {
    return "We could not find the requested item.";
  }

  if (response.status === 409) {
    return "That item already exists.";
  }

  if (response.status === 429) {
    if (typeof payload?.message === "string" && payload.message.trim()) {
      return payload.message;
    }
    return "Too many requests. Please wait a moment and try again.";
  }

  if (response.status === 400 || response.status === 422) {
    // If the API returned a specific message, surface it directly so the UI
    // can display field-level validation messages like "customer.email: ..."
    if (typeof payload?.message === "string" && payload.message.trim()) {
      return payload.message;
    }

    const validationLike = Boolean(
      payload?.errors ||
        Array.isArray(payload?.message) ||
        /zod|validation|required|invalid|expected/i.test(
          [
            typeof payload?.message === "string" ? payload.message : "",
            typeof payload?.error === "string" ? payload.error : "",
            typeof text === "string" ? text : "",
          ].join(" "),
        ),
    );

    if (validationLike) {
      return "Please review the form fields and try again.";
    }

    return "We could not complete that request. Please check your input and try again.";
  }

  if (response.status >= 500) {
    return "Something went wrong on the server. Please try again.";
  }

  return msg || "We could not complete your request. Please try again.";
}

async function apiRequestOnce<T>(path: string, init?: RequestInit): Promise<T> {
  const defaultCache =
    typeof window === "undefined"
      ? init?.next?.revalidate !== undefined
        ? undefined
        : "force-cache"
      : "no-store";

  let response = await fetch(getApiRequestUrl(path), {
    ...init,
    cache: init?.cache ?? defaultCache,
    credentials: "include",
    headers: makeHeaders(init?.headers),
  });

  const isPortalRefreshRequest = path === "/portal/auth/refresh-tokens";
  const isAdminRefreshRequest = path === "/admin/auth/refresh-tokens";
  const requestAuthorization = new Headers(init?.headers).get("Authorization");
  if (
    response.status === 401 &&
    path.startsWith("/portal/") &&
    !isPortalRefreshRequest &&
    requestAuthorization &&
    typeof window !== "undefined"
  ) {
    const refreshedToken = await refreshPortalAccessToken();
    if (refreshedToken) {
      const headers = new Headers(init?.headers);
      headers.set("Authorization", `Bearer ${refreshedToken}`);
      response = await fetch(getApiRequestUrl(path), {
        ...init,
        cache: init?.cache ?? (typeof window === "undefined" ? "force-cache" : "no-store"),
        credentials: "include",
        headers: makeHeaders(headers),
      });
    }
  }

  if (
    response.status === 401 &&
    path.startsWith("/admin/") &&
    !isAdminRefreshRequest &&
    requestAuthorization &&
    typeof window !== "undefined"
  ) {
    const refreshedToken = await refreshAdminAccessToken();
    if (refreshedToken) {
      const headers = new Headers(init?.headers);
      headers.set("Authorization", `Bearer ${refreshedToken}`);
      response = await fetch(getApiRequestUrl(path), {
        ...init,
        cache: init?.cache ?? "no-store",
        credentials: "include",
        headers: makeHeaders(headers),
      });
    }
  }

  if (
    response.status === 401 &&
    path.startsWith("/portal/") &&
    typeof window !== "undefined"
  ) {
    window.localStorage.removeItem("portalToken");
    window.localStorage.removeItem("portalUser");
    window.dispatchEvent(new Event("portal-session-expired"));
  }

  // For login 403 with requiresEmailVerification, return the raw payload instead of throwing
  if (response.status === 403 && path === "/portal/auth/login") {
    const text2 = await response.text().catch(() => "");
    try {
      const payload2 = text2 ? JSON.parse(text2) : null;
      if (payload2?.requiresEmailVerification === true) {
        return payload2 as T;
      }
    } catch {}
  }

  if (!response.ok) {
    const message = await readApiError(response);

    const retryAfterHeader = response.headers.get("Retry-After");
    const rateLimitHeader = response.headers.get("RateLimit");
    const rateLimitPolicyHeader = response.headers.get("RateLimit-Policy");

    const err = new ApiError(message, response.status);
    err.retryAfter = retryAfterHeader ? Number(retryAfterHeader) : null;
    err.rateLimit = rateLimitHeader;
    err.rateLimitPolicy = rateLimitPolicyHeader;

    throw err;
  }

  if (response.status === 204) {
    return undefined as T;
  }

  const text = await response.text();
  if (!text) {
    return undefined as T;
  }

  try {
    return JSON.parse(text) as T;
  } catch {
    return text as T;
  }
}

const RETRIABLE_NETWORK_CODES = new Set([
  "UND_ERR_CONNECT_TIMEOUT",
  "ECONNRESET",
  "EAI_AGAIN",
  "ENOTFOUND",
]);

function isRetriableNetworkError(error: unknown): boolean {
  let current: unknown = error;

  for (let depth = 0; depth < 5; depth += 1) {
    if (!current || typeof current !== "object") break;

    const candidate = current as { cause?: unknown; code?: unknown };
    if (
      typeof candidate.code === "string" &&
      RETRIABLE_NETWORK_CODES.has(candidate.code)
    ) {
      return true;
    }
    current = candidate.cause;
  }

  return (
    error instanceof TypeError &&
    /terminated|fetch failed|socket/i.test(error.message)
  );
}

const wait = (milliseconds: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, milliseconds));

async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const method = (init?.method ?? "GET").toUpperCase();
  const mayRetry =
    typeof window === "undefined" &&
    ["GET", "HEAD", "OPTIONS"].includes(method);
  const maxAttempts = mayRetry ? 3 : 1;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      return await apiRequestOnce<T>(path, init);
    } catch (error) {
      if (attempt === maxAttempts || !isRetriableNetworkError(error)) {
        throw error;
      }

      await wait(600 * attempt);
    }
  }

  throw new Error(`Request failed after ${maxAttempts} attempts: ${path}`);
}

export const zowkinsApi = {
  createAdminAccount(payload: AdminCreateAccountInput) {
    return apiRequest<AdminAuthResponse>("/admin/auth/create-account", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  },
  loginAdmin(payload: AdminLoginInput) {
    return apiRequest<AdminAuthResponse>("/admin/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  },
  refreshAdminTokens() {
    return refreshAdminAccessToken().then((accessToken) => {
      if (!accessToken) {
        throw new ApiError("Could not refresh the admin session.", 401);
      }
      return { accessToken };
    });
  },
  logoutAdmin() {
    return apiRequest<AdminLogoutResponse>("/admin/auth/logout", {
      method: "POST",
    });
  },
  resetAdminPassword(payload: AdminResetPasswordInput & { redirectUrl?: string }) {
    const params = new URLSearchParams();
    if (payload.redirectUrl) params.set("redirectUrl", payload.redirectUrl);
    const search = params.toString();

    return apiRequest<void>(`/admin/auth/reset-password${search ? `?${search}` : ""}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...payload,
        argument: { redirectUrl: payload.redirectUrl },
      }),
    });
  },
  setNewAdminPassword(token: string, payload: AdminSetNewPasswordInput) {
    return apiRequest<AdminAuthResponse>(`/admin/auth/set-new-password/${encodeURIComponent(token)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  },
  getAdminUser(id: string, token: string) {
    return apiRequest<AdminUserProfile>(`/admin/users/${encodeURIComponent(id)}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
  updateAdminMe(token: string, payload: AdminProfileUpdateInput) {
    const formData = new FormData();
    const { files, ...data } = payload;
    appendJsonPart(formData, data);
    appendFilesPart(formData, files);

    return apiRequest<AdminUserProfile>("/admin/users/me", {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });
  },
  updateAdminPassword(token: string, payload: { currentPassword: string; newPassword: string }) {
    return apiRequest<AdminUserProfile>("/admin/users/me/password", {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  },
  listAdminProducts(token: string) {
    return apiRequest<unknown>("/admin/products", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }).then((response) => normalizeProducts(response));
  },
  listProducts() {
    return apiRequest<unknown>("/products", {
      next: { revalidate: 30 },
    }).then((response) => normalizeProducts(response));
  },
  getAdminProductStats(token: string) {
    return apiRequest<AdminProductStatsResponse>("/admin/products/stats", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
  getAdminProduct(token: string, id: string) {
    return apiRequest<ProductDetails>(`/admin/products/${encodeURIComponent(id)}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }).then((product) => normalizeProduct(product as ProductDetails & { _id?: string }));
  },
  createAdminProduct(token: string, payload: AdminProductInput) {
    const formData = new FormData();
    const { files, specs, ...data } = payload;
    appendJsonPart(
      formData,
      specs == null ? data : { ...data, specs, specifications: specs },
    );
    appendFilesPart(formData, files);

    return apiRequest<ProductDetails>("/admin/products", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });
  },
  updateAdminProduct(token: string, id: string, payload: AdminProductInput) {
    const formData = new FormData();
    const { files, specs, ...data } = payload;
    appendJsonPart(
      formData,
      specs == null ? data : { ...data, specs, specifications: specs },
    );
    appendFilesPart(formData, files);

    return apiRequest<ProductDetails>(`/admin/products/${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });
  },
  deleteAdminProduct(token: string, id: string) {
    return apiRequest<void>(`/admin/products/${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
  createAdminDeliveryMethod(token: string, payload: AdminDeliveryMethodInput) {
    return apiRequest<DeliveryMethod>("/admin/delivery-methods", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  },
  listAdminDeliveryMethods(
    token: string,
    query?: {
      name?: string;
      isActive?: string;
      visibility?: string;
    },
  ) {
    const params = new URLSearchParams();
    if (query?.name) params.set("name", query.name);
    if (query?.isActive) params.set("isActive", query.isActive);
    if (query?.visibility) params.set("visibility", query.visibility);
    const search = params.toString();

    return apiRequest<DeliveryMethod[]>(`/admin/delivery-methods${search ? `?${search}` : ""}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
  getAdminDeliveryMethod(token: string, deliveryMethodId: string) {
    return apiRequest<DeliveryMethod>(`/admin/delivery-methods/${encodeURIComponent(deliveryMethodId)}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
  updateAdminDeliveryMethod(token: string, deliveryMethodId: string, payload: AdminDeliveryMethodInput) {
    return apiRequest<DeliveryMethod>(`/admin/delivery-methods/${encodeURIComponent(deliveryMethodId)}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  },
  deleteAdminDeliveryMethod(token: string, deliveryMethodId: string) {
    return apiRequest<void>(`/admin/delivery-methods/${encodeURIComponent(deliveryMethodId)}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
  createAdminCategory(token: string, payload: AdminCategoryInput) {
    const formData = new FormData();
    const { files, ...data } = payload;
    appendJsonPart(formData, data);
    appendFilesPart(formData, files);

    return apiRequest<unknown>("/admin/categories", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    }).then((response) => {
      const category = normalizeCategoryResponse(response);
      if (!category) {
        throw new Error("Category response is missing an id.");
      }
      return category;
    });
  },
  listAdminCategories(token: string) {
    return apiRequest<unknown>("/admin/categories", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }).then((response) => normalizeCategories(response));
  },
  getAdminCategory(token: string, id: string) {
    return apiRequest<unknown>(`/admin/categories/${encodeURIComponent(id)}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }).then((response) => {
      const category = normalizeCategoryResponse(response);
      if (!category) {
        throw new Error("Category response is missing an id.");
      }
      return category;
    });
  },
  updateAdminCategory(token: string, id: string, payload: AdminCategoryInput) {
    const formData = new FormData();
    const { files, ...data } = payload;
    appendJsonPart(formData, data);
    appendFilesPart(formData, files);

    return apiRequest<unknown>(`/admin/categories/${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    }).then((response) => {
      const category = normalizeCategoryResponse(response);
      if (!category) {
        throw new Error("Category response is missing an id.");
      }
      return category;
    });
  },
  deleteAdminCategory(token: string, id: string) {
    return apiRequest<void>(`/admin/categories/${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
  listAdminCustomers(
    token: string,
    query?: {
      status?: string;
      isReferralPartner?: boolean;
    },
  ) {
    const params = new URLSearchParams();
    if (query?.status) params.set("status", query.status);
    if (typeof query?.isReferralPartner === "boolean") params.set("isReferralPartner", String(query.isReferralPartner));
    const search = params.toString();

    return apiRequest<AdminCustomer[]>(`/admin/customers${search ? `?${search}` : ""}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
  getAdminCustomerStats(token: string) {
    return apiRequest<AdminCustomerStatsResponse>("/admin/customers/stats", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
  listAdminNonReferralCustomers(token: string) {
    return this.listAdminCustomers(token, {
      isReferralPartner: false,
    });
  },
  getAdminCustomer(token: string, userId: string) {
    return apiRequest<AdminCustomer>(`/admin/customers/${encodeURIComponent(userId)}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
  updateAdminCustomer(token: string, userId: string, payload: AdminCustomerUpdateInput) {
    return apiRequest<void>(`/admin/customers/${encodeURIComponent(userId)}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  },
  deleteAdminCustomer(token: string, userId: string) {
    return apiRequest<void>(`/admin/customers/${encodeURIComponent(userId)}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
  createAdminOrder(token: string, payload: AdminOrderCreateInput) {
    return apiRequest<AdminOrderDetailResponse>("/admin/orders", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    }).then((res) => ({
      ...res,
      order: normalizeOrder(res.order as AdminOrder & { _id?: string }),
    }));
  },
  listAdminOrders(
    token: string,
    query?: {
      orderStatus?: string;
      paymentStatus?: string;
      customer?: string;
      referralPartner?: string;
      sortBy?: string;
      limit?: number;
      page?: number;
    },
  ) {
    const params = new URLSearchParams();
    if (query?.orderStatus) params.set("orderStatus", query.orderStatus);
    if (query?.paymentStatus) params.set("paymentStatus", query.paymentStatus);
    if (query?.customer) params.set("customer", query.customer);
    if (query?.referralPartner) params.set("referralPartner", query.referralPartner);
    if (query?.sortBy) params.set("sortBy", query.sortBy);
    if (typeof query?.limit === "number") params.set("limit", String(query.limit));
    if (typeof query?.page === "number") params.set("page", String(query.page));
    const search = params.toString();

    return apiRequest<AdminOrderListResponse>(`/admin/orders${search ? `?${search}` : ""}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }).then((res) => ({
      ...res,
      orders: normalizeOrders(res.orders as (AdminOrder & { _id?: string })[]),
    }));
  },
  getAdminOrderStats(token: string) {
    return apiRequest<AdminOrderStatsResponse>("/admin/orders/stats", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
  getAdminOrder(token: string, orderId: string) {
    return apiRequest<AdminOrderDetailResponse>(`/admin/orders/${encodeURIComponent(orderId)}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }).then((res) => ({
      ...res,
      order: normalizeOrder((res.order ?? {}) as AdminOrder & { _id?: string }),
    }));
  },
  updateAdminOrder(token: string, orderId: string, payload: AdminOrderUpdateInput) {
    return apiRequest<AdminOrderDetailResponse>(`/admin/orders/${encodeURIComponent(orderId)}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    }).then((res) => ({
      ...res,
      order: normalizeOrder((res.order ?? {}) as AdminOrder & { _id?: string }),
    }));
  },
  updateAdminOrderProducts(token: string, orderId: string, payload: AdminOrderProductsUpdateInput) {
    return apiRequest<AdminOrderDetailResponse>(`/admin/orders/${encodeURIComponent(orderId)}/products`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    }).then((res) => ({
      ...res,
      order: normalizeOrder((res.order ?? {}) as AdminOrder & { _id?: string }),
    }));
  },
  generateAdminOrderPaymentLink(token: string, orderId: string, payload?: AdminGeneratePaymentLinkInput) {
    const raw = payload?.callbackUrl?.trim();
    let callbackUrl: string;
    if (raw) {
      try {
        new URL(raw);
        callbackUrl = raw;
      } catch {
        callbackUrl = typeof window !== "undefined" ? window.location.origin + "/admin/orders" : "https://zowkins.com/admin/orders";
      }
    } else {
      callbackUrl = typeof window !== "undefined" ? window.location.origin + "/admin/orders" : "https://zowkins.com/admin/orders";
    }
    return apiRequest<AdminGeneratePaymentLinkResponse>(
      `/admin/orders/${encodeURIComponent(orderId)}/generate-payment-link`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ callbackUrl }),
      },
    );
  },
  listAdminTeam(token: string) {
    return apiRequest<AdminTeamMember[]>("/admin/team", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }).then((members) =>
      members
        .map((member) => normalizeAdminTeamMember(member as AdminTeamMember & { _id?: string }))
        .filter((member) => Boolean(member.id)),
    );
  },
  inviteAdminTeamMember(token: string, payload: AdminTeamInviteInput & { redirectUrl?: string }) {
    const params = new URLSearchParams();
    if (payload.redirectUrl) params.set("redirectUrl", payload.redirectUrl);
    const search = params.toString();

    return apiRequest<void>(`/admin/team/invite-member${search ? `?${search}` : ""}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...payload,
        argument: { redirectUrl: payload.redirectUrl },
      }),
    });
  },
  acceptAdminTeamInvite(token: string, payload: AdminTeamAcceptInviteInput) {
    return apiRequest<{ user: AdminTeamMember; accessToken: string }>(`/admin/team/accept-invite/${encodeURIComponent(token)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    }).then((response) => ({
      ...response,
      user: normalizeAdminTeamMember(response.user as AdminTeamMember & { _id?: string }),
    }));
  },
  resendAdminTeamInvite(token: string, memberId: string, payload?: { redirectUrl?: string }) {
    const params = new URLSearchParams();
    if (payload?.redirectUrl) {
      params.set("redirectUrl", payload.redirectUrl);
    }
    const search = params.toString();

    return apiRequest<void>(
      `/admin/team/resend-invite/${encodeURIComponent(memberId)}${search ? `?${search}` : ""}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: payload
          ? JSON.stringify({
              ...payload,
              argument: { redirectUrl: payload.redirectUrl },
            })
          : undefined,
      },
    );
  },
  updateAdminTeamMember(token: string, memberId: string, payload: AdminTeamUpdateInput) {
    return apiRequest<AdminTeamMember>(`/admin/team/${encodeURIComponent(memberId)}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    }).then((member) => normalizeAdminTeamMember(member as AdminTeamMember & { _id?: string }));
  },
  deleteAdminTeamMember(token: string, memberId: string) {
    return apiRequest<AdminTeamMember>(`/admin/team/${encodeURIComponent(memberId)}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
  listDeliveryMethods() {
    return apiRequest<DeliveryMethod[]>("/delivery-methods").then(normalizeDeliveryMethods);
  },
  listCategories(query?: { page?: number; limit?: number }) {
    const params = new URLSearchParams();
    if (typeof query?.page === "number") params.set("page", String(query.page));
    if (typeof query?.limit === "number") params.set("limit", String(query.limit));
    const search = params.toString();

    return apiRequest<CategoryListResponse>(
      `/categories${search ? `?${search}` : ""}`,
      { next: { revalidate: 30 } },
    );
  },
  getCategoryBySlug(slug: string) {
    return apiRequest<CategoryDetails>(
      `/categories/${encodeURIComponent(slug)}`,
      { next: { revalidate: 30 } },
    );
  },
  listCategoryProducts(
    slug: string,
    query?: { page?: number; limit?: number; minPrice?: number; maxPrice?: number; subcategories?: string[] },
  ) {
    const params = new URLSearchParams();
    if (typeof query?.page === "number") params.set("page", String(query.page));
    if (typeof query?.limit === "number") params.set("limit", String(query.limit));
    if (typeof query?.minPrice === "number") params.set("minPrice", String(query.minPrice));
    if (typeof query?.maxPrice === "number") params.set("maxPrice", String(query.maxPrice));
    query?.subcategories?.forEach((sub) => params.append("subcategories", sub));
    const search = params.toString();

    return apiRequest<CategoryProductsResponse>(
      `/categories/${encodeURIComponent(slug)}/products${search ? `?${search}` : ""}`,
      { next: { revalidate: 30 } },
    ).then((response) => ({
      ...response,
      products: Array.isArray(response.products)
        ? normalizeProducts(response.products).filter(isPublicProduct)
        : [],
    }));
  },
  createPortalAccount(payload: PortalCreateAccountInput) {
    return apiRequest<PortalEmailVerificationPending>("/portal/auth/create-account", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  },
  verifyPortalEmail(payload: PortalVerifyEmailInput) {
    return apiRequest<PortalAuthResponse>("/portal/auth/verify-email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  },
  resendPortalOtp(payload: PortalResendOtpInput) {
    return apiRequest<PortalResendOtpResponse>("/portal/auth/resend-otp", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  },
  loginPortal(payload: PortalLoginInput) {
    return apiRequest<PortalAuthResponse | PortalEmailVerificationPending>("/portal/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  },
  refreshPortalTokens() {
    return apiRequest<PortalRefreshResponse>("/portal/auth/refresh-tokens", {
      method: "POST",
    });
  },
  logoutPortal() {
    return apiRequest<PortalLogoutResponse>("/portal/auth/logout", {
      method: "POST",
    });
  },
  resetPortalPassword(payload: PortalResetPasswordInput & { redirectUrl?: string }) {
    const params = new URLSearchParams();
    if (payload.redirectUrl) params.set("redirectUrl", payload.redirectUrl);
    const search = params.toString();

    return apiRequest<void>(`/portal/auth/reset-password${search ? `?${search}` : ""}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email: payload.email }),
    });
  },
  setNewPortalPassword(token: string, payload: PortalSetNewPasswordInput) {
    return apiRequest<PortalAuthResponse>(`/portal/auth/set-new-password/${encodeURIComponent(token)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  },
  getProductBySlug(slug: string) {
    return apiRequest<ProductDetails>(`/products/${encodeURIComponent(slug)}`, {
      cache: "no-store",
    }).then((product) => {
      const normalized = normalizeProduct(product as ProductDetails & { _id?: string });
      if (!isPublicProduct(normalized)) throw new ApiError("Product not found", 404);
      return normalized;
    });
  },
  getPortalMe(token: string) {
    return apiRequest<PortalUser>("/portal/users/me", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
  updatePortalMe(
    token: string,
    payload: Partial<Pick<PortalUser, "firstName" | "lastName" | "phoneNumber" | "gender" | "dateOfBirth">>,
  ) {
    return apiRequest<PortalUser>("/portal/users/me", {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  },
  updatePortalPassword(token: string, payload: { currentPassword: string; newPassword: string }) {
    return apiRequest<PortalUser>("/portal/users/me/password", {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  },
  createPortalOrder(token: string | null | undefined, payload: CreatePortalOrderInput) {
    const headers: HeadersInit = {
      "Content-Type": "application/json",
    };
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    // Ensure from and argument are populated if missing, as they seem to be required by some backends
    const finalPayload = {
      ...payload,
      generatePaymentLink: payload.generatePaymentLink ?? true,
      from: payload.from || { email: payload.customer.email },
      argument: payload.argument || { from: { email: payload.customer.email } },
    };

    return apiRequest<
      PortalCreateOrderResponse & {
        order?: PortalOrder;
        paymentUrl?: string;
        authorizationUrl?: string;
        authorization_url?: string;
        link?: string;
        url?: string;
        data?: {
          authorization_url?: string;
          authorizationUrl?: string;
          paymentLink?: string;
          paymentUrl?: string;
          link?: string;
          url?: string;
        };
      }
    >("/portal/orders", {
      method: "POST",
      headers,
      body: JSON.stringify(finalPayload),
    }).then((res) => ({
      ...res,
      order: res.order
        ? normalizeOrder(res.order as PortalOrder & { _id?: string })
        : undefined,
    }));
  },
  listPortalOrders(token: string, query?: { sortBy?: string; limit?: number; page?: number }) {
    const params = new URLSearchParams();
    if (query?.sortBy) params.set("sortBy", query.sortBy);
    if (typeof query?.limit === "number") params.set("limit", String(query.limit));
    if (typeof query?.page === "number") params.set("page", String(query.page));
    const search = params.toString();

    return apiRequest<PortalOrderListResponse>(`/portal/orders${search ? `?${search}` : ""}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }).then((res) => ({
      ...res,
      orders: normalizeOrders(res.orders as (PortalOrder & { _id?: string })[]),
    }));
  },
  getPortalOrder(token: string, orderId: string) {
    return apiRequest<PortalOrderDetailResponse>(`/portal/orders/${encodeURIComponent(orderId)}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }).then((res) => ({
      ...res,
      order: normalizeOrder((res.order ?? {}) as PortalOrder & { _id?: string }),
    }));
  },
  getRecentPortalOrders(token: string) {
    return apiRequest<PortalOrderListResponse>("/portal/orders/recent", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }).then((res) => ({
      ...res,
      orders: normalizeOrders(res.orders as (PortalOrder & { _id?: string })[]),
    }));
  },
  getPortalOrderStats(token: string) {
    return apiRequest<PortalOrderStatsResponse>("/portal/orders/stats", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
  createDeliveryAddress(token: string, userId: string, payload: Omit<DeliveryAddress, "id">) {
    return apiRequest<DeliveryAddress>(`/portal/delivery-address/${encodeURIComponent(userId)}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  },
  listDeliveryAddresses(token: string, userId: string) {
    return apiRequest<DeliveryAddressApiRecord[]>(
      `/portal/delivery-address/${encodeURIComponent(userId)}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    ).then((addresses): DeliveryAddress[] => {
      if (!Array.isArray(addresses)) return [];

      const seenIds = new Set<string>();
      return addresses.flatMap((address) => {
        const id = address.id || address._id;
        if (!id || seenIds.has(id)) return [];

        seenIds.add(id);
        return [{ ...address, id }];
      });
    });
  },
  getDeliveryAddress(token: string, userId: string, addressId: string) {
    return apiRequest<DeliveryAddress>(
      `/portal/delivery-address/${encodeURIComponent(userId)}/${encodeURIComponent(addressId)}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
  },
  updateDeliveryAddress(
    token: string,
    userId: string,
    addressId: string,
    payload: Omit<DeliveryAddress, "id">,
  ) {
    return apiRequest<DeliveryAddress>(
      `/portal/delivery-address/${encodeURIComponent(userId)}/${encodeURIComponent(addressId)}`,
      {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      },
    );
  },
  deleteDeliveryAddress(token: string, userId: string, addressId: string) {
    return apiRequest<void>(
      `/portal/delivery-address/${encodeURIComponent(userId)}/${encodeURIComponent(addressId)}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
  },

// Portal Quote
  requestPortalQuote(
    token: string | null | undefined,
    payload:
      | {
          data: string;
          files?: File[] | File | null;
        }
      | {
          customer: {
            firstName: string;
            lastName: string;
            email: string;
            phoneNumber: string;
          };
          items: Array<{ name: string; quantity: number }>;
          deliveryAddress: {
            phoneNumber: string;
            street: string;
            city: string;
            state: string;
            country: string;
            postalCode: string;
          };
          note?: string;
          files?: File[] | File | null;
        },
  ) {
    const formData = new FormData();

    if ("data" in payload) {
      formData.append("data", payload.data);
    } else {
      const data = {
        customer: payload.customer,
        items: payload.items,
        deliveryAddress: payload.deliveryAddress,
        note: payload.note,
      };

      formData.append("data", JSON.stringify(data));
    }

    appendFilesPart(formData, payload.files);

    const headers: HeadersInit = {};
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    return apiRequest<PortalOrderQuoteResponse>("/portal/orders/quote", {
      method: "POST",
      headers,
      body: formData,
    });
  },

  // App Settings
  getApp() {
    return apiRequest<{ app: App }>("/app");
  },

  createApp(token: string, payload: AppInput) {
    return apiRequest<{ app: App }>("/app", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  },

  updateApp(token: string, payload: AppUpdate) {
    return apiRequest<{ app: App }>("/app", {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  },

  updateAppContact(token: string, payload: AppContactUpdate) {
    return apiRequest<{ app: App }>("/app/contact", {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  },

  uploadHeroImage(token: string, files: File | File[]) {
    const formData = new FormData();
    const fileList = Array.isArray(files) ? files : [files];

    fileList.forEach((file) => {
      formData.append("files", file);
    });

    return apiRequest<{ app: App }>("/app/upload-hero-image", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });
  },
};
