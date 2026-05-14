import { ApiItemResponse, ApiListResponse, Product } from "@/features/products/types/product";

function getRequiredEnv(name: "NOROFF_API_BASE_URL" | "NOROFF_API_KEY" | "NOROFF_BEARER_TOKEN") {
  const value = process.env[name];

  if (!value) {
    throw new Error(
      `Missing environment variable: ${name}. Create a .env.local file in the project root, copy the variables from .env.example, fill in the real values, and restart npm run dev.`,
    );
  }

  return value;
}

async function apiRequest<T>(path: string): Promise<T> {
  const resolvedBaseUrl = getRequiredEnv("NOROFF_API_BASE_URL");
  const resolvedApiKey = getRequiredEnv("NOROFF_API_KEY");
  const resolvedBearerToken = getRequiredEnv("NOROFF_BEARER_TOKEN");

  const response = await fetch(`${resolvedBaseUrl}${path}`, {
    headers: {
      Authorization: `Bearer ${resolvedBearerToken}`,
      "X-Noroff-API-Key": resolvedApiKey,
    },
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}: ${response.statusText}`);
  }

  return (await response.json()) as T;
}

export async function getProducts() {
  const response = await apiRequest<ApiListResponse<Product>>("/online-shop");
  return response.data;
}

export async function getProductById(id: string) {
  const response = await apiRequest<ApiItemResponse<Product>>(`/online-shop/${id}`);
  return response.data;
}
