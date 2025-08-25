import { z } from 'zod';
import { createTRPCRouter, protectedProcedure, publicProcedure } from '~/server/api/trpc';

const slugify = (text: string): string => {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9 -]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
    .replace(/^-+|-+$/g, '');
};

export const blogRouter = createTRPCRouter({
  // Public procedures
  getPublishedPosts: publicProcedure
    .input(
      z.object({
        limit: z.number().min(1).max(100).default(10),
        cursor: z.string().nullish(),
        categorySlug: z.string().optional(),
      })
    )
    .query(async ({ ctx, input }) => {
      const { limit, cursor, categorySlug } = input;

      const posts = await ctx.db.blogPost.findMany({
        take: limit + 1,
        cursor: cursor ? { id: cursor } : undefined,
        where: {
          published: true,
          publishedAt: { lte: new Date() },
          ...(categorySlug && {
            categories: {
              some: {
                category: {
                  slug: categorySlug,
                },
              },
            },
          }),
        },
        orderBy: { publishedAt: 'desc' },
        include: {
          author: {
            select: { name: true },
          },
          categories: {
            include: {
              category: true,
            },
          },
        },
      });

      let nextCursor: typeof cursor | undefined = undefined;
      if (posts.length > limit) {
        const nextItem = posts.pop();
        nextCursor = nextItem!.id;
      }

      return {
        posts,
        nextCursor,
      };
    }),

  getPostBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ ctx, input }) => {
      return ctx.db.blogPost.findUnique({
        where: { slug: input.slug, published: true },
        include: {
          author: {
            select: { name: true },
          },
          categories: {
            include: {
              category: true,
            },
          },
        },
      });
    }),

  getCategories: publicProcedure.query(async ({ ctx }) => {
    return ctx.db.category.findMany({
      orderBy: { name: 'asc' },
      include: {
        _count: {
          select: {
            posts: {
              where: {
                post: {
                  published: true,
                },
              },
            },
          },
        },
      },
    });
  }),

  // Admin procedures
  getAllPosts: protectedProcedure.query(async ({ ctx }) => {
    if (ctx.session.user.role !== 'admin') {
      throw new Error('Unauthorized');
    }

    return ctx.db.blogPost.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        author: {
          select: { name: true },
        },
        categories: {
          include: {
            category: true,
          },
        },
      },
    });
  }),

  createPost: protectedProcedure
    .input(
      z.object({
        title: z.string().min(1).max(200),
        content: z.string().min(1),
        excerpt: z.string().max(500).optional(),
        featuredImage: z.string().url().optional(),
        published: z.boolean().default(false),
        categoryIds: z.array(z.string()).optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      if (ctx.session.user.role !== 'admin') {
        throw new Error('Unauthorized');
      }

      const slug = slugify(input.title);

      // Check if slug already exists
      const existingPost = await ctx.db.blogPost.findUnique({
        where: { slug },
      });

      const finalSlug = existingPost ? `${slug}-${Date.now()}` : slug;

      const post = await ctx.db.blogPost.create({
        data: {
          title: input.title,
          slug: finalSlug,
          content: input.content,
          excerpt: input.excerpt,
          featuredImage: input.featuredImage,
          published: input.published,
          publishedAt: input.published ? new Date() : null,
          authorId: ctx.session.user.id,
        },
      });

      // Add categories if provided
      if (input.categoryIds && input.categoryIds.length > 0) {
        await ctx.db.categoryOnPost.createMany({
          data: input.categoryIds.map((categoryId) => ({
            postId: post.id,
            categoryId,
          })),
        });
      }

      return post;
    }),

  updatePost: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        title: z.string().min(1).max(200).optional(),
        content: z.string().min(1).optional(),
        excerpt: z.string().max(500).optional(),
        featuredImage: z.string().url().optional(),
        published: z.boolean().optional(),
        categoryIds: z.array(z.string()).optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      if (ctx.session.user.role !== 'admin') {
        throw new Error('Unauthorized');
      }

      const { id, categoryIds, ...updateData } = input;

      let slug = undefined;
      if (input.title) {
        slug = slugify(input.title);
        const existingPost = await ctx.db.blogPost.findFirst({
          where: { slug, NOT: { id } },
        });

        if (existingPost) {
          slug = `${slug}-${Date.now()}`;
        }
      }

      const post = await ctx.db.blogPost.update({
        where: { id },
        data: {
          ...updateData,
          ...(slug && { slug }),
          ...(input.published && !updateData.publishedAt && { publishedAt: new Date() }),
        },
      });

      // Update categories if provided
      if (categoryIds !== undefined) {
        await ctx.db.categoryOnPost.deleteMany({
          where: { postId: id },
        });

        if (categoryIds.length > 0) {
          await ctx.db.categoryOnPost.createMany({
            data: categoryIds.map((categoryId) => ({
              postId: id,
              categoryId,
            })),
          });
        }
      }

      return post;
    }),

  deletePost: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      if (ctx.session.user.role !== 'admin') {
        throw new Error('Unauthorized');
      }

      return ctx.db.blogPost.delete({
        where: { id: input.id },
      });
    }),

  // Category management
  createCategory: protectedProcedure
    .input(
      z.object({
        name: z.string().min(1).max(100),
        description: z.string().max(500).optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      if (ctx.session.user.role !== 'admin') {
        throw new Error('Unauthorized');
      }

      const slug = slugify(input.name);

      return ctx.db.category.create({
        data: {
          name: input.name,
          slug,
          description: input.description,
        },
      });
    }),

  updateCategory: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().min(1).max(100).optional(),
        description: z.string().max(500).optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      if (ctx.session.user.role !== 'admin') {
        throw new Error('Unauthorized');
      }

      const { id, ...updateData } = input;
      let slug = undefined;

      if (input.name) {
        slug = slugify(input.name);
      }

      return ctx.db.category.update({
        where: { id },
        data: {
          ...updateData,
          ...(slug && { slug }),
        },
      });
    }),

  deleteCategory: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      if (ctx.session.user.role !== 'admin') {
        throw new Error('Unauthorized');
      }

      return ctx.db.category.delete({
        where: { id: input.id },
      });
    }),
});
