export interface BlogAuthor {
  firstName: string;
  lastName: string;
  avatarUrl: string | null;
}

export interface BlogCategory {
  id: string;
  name: string;
  slug: string;
}

export interface BlogCategoryWithCount extends BlogCategory {
  _count: { posts: number };
}

export interface BlogListItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  imageUrl: string | null;
  readMinutes: number;
  isFeatured: boolean;
  publishedAt: string;
  createdAt: string;
  category: BlogCategory | null;
  author: BlogAuthor;
}

export interface BlogComment {
  id: string;
  authorName: string;
  text: string;
  createdAt: string;
  replies: BlogComment[];
}

export interface BlogPost extends BlogListItem {
  content: string;
  viewsCount: number;
  tags?: string[] | null;
  comments: BlogComment[];
}

export interface BlogListResponse {
  items: BlogListItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
