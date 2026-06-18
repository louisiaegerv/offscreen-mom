export type CartItem = {
  productId: number;
  name: string;
  priceCents: number;
  imageUrl?: string | null;
  quantity: number;
};

export type Activity = {
  id: number;
  title: string;
  quote: string | null;
  ages: string[];
  location: string;
  time: string;
  materials: string[];
  steps: string[];
  affiliateLink: string | null;
  image: string | null;
};

export type Product = {
  id: number;
  slug: string;
  name: string;
  description: string | null;
  priceCents: number;
  imageUrl: string | null;
  downloadUrl: string | null;
  affiliateUrl: string | null;
  type: string;
  isActive: boolean;
  createdAt: Date | null;
};

export type Post = {
  id: number;
  slug: string;
  title: string;
  excerpt: string | null;
  mdxContent: string;
  featuredImage: string | null;
  metaTitle: string | null;
  metaDescription: string | null;
  status: string;
  publishedAt: Date | null;
  updatedAt: Date | null;
};
