const Endpoints = {
  auth: {
    register: "/auth/register",
    login: "/auth/login",
    refresh: "/auth/refresh",
    logout: "/auth/logout",
    me: "/auth/me",
  },
  public: {
    courses: "/public/courses",
    course: (slug: string) => `/public/courses/${slug}`,
    blog: "/public/blog",
    blogCategories: "/public/blog/categories",
    blogPost: (slug: string) => `/public/blog/${slug}`,
    blogComment: (slug: string) => `/public/blog/${slug}/comments`,
  },
};
export default Endpoints;
