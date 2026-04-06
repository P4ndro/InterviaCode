import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const addComment = mutation({
    args: {
        interviewId: v.id("interviews"),
        content: v.string(),
        rating: v.number(),
    },
    handler: async (ctx, args) => {
        const identity = await ctx.auth.getUserIdentity();
        if (!identity) {
            throw new Error("Unauthorized");
        }
        const user = await ctx.db
            .query("users")
            .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
            .unique();
        if (!user) {
            throw new Error("User not found; sync your profile first");
        }
        return await ctx.db.insert("comments", {
            interviewId: args.interviewId,
            content: args.content,
            rating: args.rating,
            interviewerId: user._id,
        });
    },
});

//get all comments

export const getComments = query({
    args: {
        interviewId: v.id("interviews"),
    },
    handler: async (ctx, args) => {
        const comments = await ctx.db
        .query("comments")
        .withIndex("by_interviewId", (q) => q.eq("interviewId", args.interviewId)).collect();

        return comments;
    }
});

//get comments by interviewer

export const getCommentsByInterviewer = query({
    args: {
        interviewerId:v.id("users")
    },
    handler: async (ctx, args) => {
        const comments = await ctx.db
        .query("comments")
        .withIndex("by_interviewerId", (q) => q.eq("interviewerId", args.interviewerId)).collect();
        
        return comments;
    }   
    
});

//get comments by rating

export const getCommentsByRating = query({
    args: {
        rating: v.number(),
    },
    handler: async (ctx, args) => {
        const comments = await ctx.db
        .query("comments")
        .withIndex("by_rating", (q) => q.eq("rating", args.rating)).collect();
        
        return comments;
    }
});