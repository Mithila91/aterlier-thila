// Shopify API Functions
import { shopifyFetch } from './index';
import {
  getProductsQuery,
  getProductByHandleQuery,
  getProductRecommendationsQuery,
  getCollectionsQuery,
  getCollectionByHandleQuery,
  createCartMutation,
  addToCartMutation,
  updateCartMutation,
  removeFromCartMutation,
  getCartQuery,
  getMenuQuery,
  getShopQuery,
} from './queries';
import type {
  Product,
  Collection,
  Cart,
  Menu,
  Shop,
  ProductsResponse,
  ProductResponse,
  CollectionsResponse,
  CollectionResponse,
  CartResponse,
  CartCreateResponse,
  CartLinesAddResponse,
  CartLinesUpdateResponse,
  CartLinesRemoveResponse,
  MenuResponse,
  ShopResponse,
} from './types';

// ==================== PRODUCT FUNCTIONS ====================

export async function getProducts(options?: {
  first?: number;
  sortKey?: string;
  reverse?: boolean;
  query?: string;
}): Promise<Product[]> {
  const { first = 20, sortKey = 'BEST_SELLING', reverse = false, query } = options || {};
  
  const data = await shopifyFetch<ProductsResponse>({
    query: getProductsQuery,
    variables: { first, sortKey, reverse, query },
    tags: ['products'],
  });

  return data.products.edges.map((edge) => edge.node);
}

export async function getProductByHandle(handle: string): Promise<Product | null> {
  const data = await shopifyFetch<ProductResponse>({
    query: getProductByHandleQuery,
    variables: { handle },
    tags: ['products', `product-${handle}`],
  });

  return data.product;
}

export async function getProductRecommendations(productId: string): Promise<Product[]> {
  const data = await shopifyFetch<{ productRecommendations: Product[] }>({
    query: getProductRecommendationsQuery,
    variables: { productId },
    tags: ['products'],
  });

  return data.productRecommendations || [];
}

// ==================== COLLECTION FUNCTIONS ====================

export async function getCollections(first = 20): Promise<Collection[]> {
  const data = await shopifyFetch<CollectionsResponse>({
    query: getCollectionsQuery,
    variables: { first },
    tags: ['collections'],
  });

  return data.collections.edges.map((edge) => edge.node);
}

export async function getCollectionByHandle(
  handle: string,
  options?: {
    first?: number;
    sortKey?: string;
    reverse?: boolean;
  }
): Promise<Collection | null> {
  const { first = 50, sortKey = 'BEST_SELLING', reverse = false } = options || {};

  const data = await shopifyFetch<CollectionResponse>({
    query: getCollectionByHandleQuery,
    variables: { handle, first, sortKey, reverse },
    tags: ['collections', `collection-${handle}`],
  });

  return data.collection;
}

// ==================== CART FUNCTIONS ====================

export async function createCart(lines?: { merchandiseId: string; quantity: number }[]): Promise<Cart> {
  const data = await shopifyFetch<CartCreateResponse>({
    query: createCartMutation,
    variables: {
      input: {
        lines: lines || [],
      },
    },
    cache: 'no-store',
  });

  if (data.cartCreate.userErrors.length > 0) {
    throw new Error(data.cartCreate.userErrors[0].message);
  }

  return data.cartCreate.cart;
}

export async function getCart(cartId: string): Promise<Cart | null> {
  const data = await shopifyFetch<CartResponse>({
    query: getCartQuery,
    variables: { cartId },
    cache: 'no-store',
  });

  return data.cart;
}

export async function addToCart(
  cartId: string,
  lines: { merchandiseId: string; quantity: number }[]
): Promise<Cart> {
  const data = await shopifyFetch<CartLinesAddResponse>({
    query: addToCartMutation,
    variables: {
      cartId,
      lines,
    },
    cache: 'no-store',
  });

  if (data.cartLinesAdd.userErrors.length > 0) {
    throw new Error(data.cartLinesAdd.userErrors[0].message);
  }

  return data.cartLinesAdd.cart;
}

export async function updateCart(
  cartId: string,
  lines: { id: string; quantity: number }[]
): Promise<Cart> {
  const data = await shopifyFetch<CartLinesUpdateResponse>({
    query: updateCartMutation,
    variables: {
      cartId,
      lines,
    },
    cache: 'no-store',
  });

  if (data.cartLinesUpdate.userErrors.length > 0) {
    throw new Error(data.cartLinesUpdate.userErrors[0].message);
  }

  return data.cartLinesUpdate.cart;
}

export async function removeFromCart(cartId: string, lineIds: string[]): Promise<Cart> {
  const data = await shopifyFetch<CartLinesRemoveResponse>({
    query: removeFromCartMutation,
    variables: {
      cartId,
      lineIds,
    },
    cache: 'no-store',
  });

  if (data.cartLinesRemove.userErrors.length > 0) {
    throw new Error(data.cartLinesRemove.userErrors[0].message);
  }

  return data.cartLinesRemove.cart;
}

// ==================== MENU FUNCTIONS ====================

export async function getMenu(handle: string): Promise<Menu | null> {
  const data = await shopifyFetch<MenuResponse>({
    query: getMenuQuery,
    variables: { handle },
    tags: ['menu'],
  });

  return data.menu;
}

// ==================== SHOP FUNCTIONS ====================

export async function getShop(): Promise<Shop> {
  const data = await shopifyFetch<ShopResponse>({
    query: getShopQuery,
    tags: ['shop'],
  });

  return data.shop;
}

// ==================== HELPER FUNCTIONS ====================

export function formatPrice(amount: string, currencyCode: string): string {
  return new Intl.NumberFormat('sv-SE', {
    style: 'currency',
    currency: currencyCode,
  }).format(parseFloat(amount));
}

export function getProductUrl(handle: string): string {
  return `/products/${handle}`;
}

export function getCollectionUrl(handle: string): string {
  return `/collections/${handle}`;
}
