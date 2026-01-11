// Shopify Storefront API Types

export type Money = {
  amount: string;
  currencyCode: string;
};

export type Image = {
  url: string;
  altText: string | null;
  width: number;
  height: number;
};

export type ProductOption = {
  id: string;
  name: string;
  values: string[];
};

export type ProductVariant = {
  id: string;
  title: string;
  availableForSale: boolean;
  selectedOptions: {
    name: string;
    value: string;
  }[];
  price: Money;
  compareAtPrice: Money | null;
  image?: Image;
};

export type Product = {
  id: string;
  handle: string;
  title: string;
  description: string;
  descriptionHtml: string;
  availableForSale: boolean;
  options: ProductOption[];
  priceRange: {
    minVariantPrice: Money;
    maxVariantPrice: Money;
  };
  compareAtPriceRange: {
    minVariantPrice: Money;
    maxVariantPrice: Money;
  };
  featuredImage: Image | null;
  images: {
    edges: {
      node: Image;
    }[];
  };
  variants: {
    edges: {
      node: ProductVariant;
    }[];
  };
  tags: string[];
  vendor: string;
  productType: string;
  createdAt: string;
  updatedAt: string;
  seo: {
    title: string | null;
    description: string | null;
  };
};

export type Collection = {
  id: string;
  handle: string;
  title: string;
  description: string;
  image: Image | null;
  seo: {
    title: string | null;
    description: string | null;
  };
  products: {
    edges: {
      node: Product;
    }[];
  };
};

export type CartItem = {
  id: string;
  quantity: number;
  merchandise: {
    id: string;
    title: string;
    selectedOptions: {
      name: string;
      value: string;
    }[];
    product: {
      id: string;
      handle: string;
      title: string;
      featuredImage: Image | null;
    };
    price: Money;
  };
};

export type Cart = {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: {
    subtotalAmount: Money;
    totalAmount: Money;
    totalTaxAmount: Money | null;
  };
  lines: {
    edges: {
      node: CartItem;
    }[];
  };
};

// GraphQL Response Types
export type ProductsResponse = {
  products: {
    edges: {
      node: Product;
      cursor: string;
    }[];
    pageInfo: {
      hasNextPage: boolean;
      hasPreviousPage: boolean;
    };
  };
};

export type ProductResponse = {
  product: Product | null;
};

export type CollectionsResponse = {
  collections: {
    edges: {
      node: Collection;
    }[];
  };
};

export type CollectionResponse = {
  collection: Collection | null;
};

export type CartResponse = {
  cart: Cart | null;
};

export type CartCreateResponse = {
  cartCreate: {
    cart: Cart;
    userErrors: {
      field: string[];
      message: string;
    }[];
  };
};

export type CartLinesAddResponse = {
  cartLinesAdd: {
    cart: Cart;
    userErrors: {
      field: string[];
      message: string;
    }[];
  };
};

export type CartLinesUpdateResponse = {
  cartLinesUpdate: {
    cart: Cart;
    userErrors: {
      field: string[];
      message: string;
    }[];
  };
};

export type CartLinesRemoveResponse = {
  cartLinesRemove: {
    cart: Cart;
    userErrors: {
      field: string[];
      message: string;
    }[];
  };
};

// Menu / Navigation
export type MenuItem = {
  id: string;
  title: string;
  url: string;
  items: MenuItem[];
};

export type Menu = {
  id: string;
  title: string;
  items: MenuItem[];
};

export type MenuResponse = {
  menu: Menu | null;
};

// Shop Info
export type Shop = {
  name: string;
  description: string | null;
  primaryDomain: {
    url: string;
  };
  brand?: {
    logo?: {
      image: Image;
    };
  };
};

export type ShopResponse = {
  shop: Shop;
};
