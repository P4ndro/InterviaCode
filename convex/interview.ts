import { mutation, query } from "./_generated/server";
import { v } from "convex/values";



export const getAllInterviews = query({

    handler: async (ctx) => {
        const identity = await ctx.auth.getUserIdentity();
        if (!identity) {
            throw new Error("Unauthorized");
        }
        const interviews = await ctx.db.query("interviews").collect();

        return interviews;
    }
});

export const getMyInterviews = query({
    args: {
        candidateId: v.string(),
    },
    handler: async (ctx, args) => {
        return await ctx.db.query("interviews").withIndex("by_candidateId", (q) => q.eq("candidateId", args.candidateId)).collect();
    },
})

export const getInterviewByStreamCallId = query({
    args: {
        streamCalledId: v.string(),
    },
    handler: async (ctx, args) => {
        return await ctx.db.query("interviews").withIndex("by_stream_call_id", (q) => q.eq("streamCalledId", args.streamCalledId)).first();
    },
});

export const createInterview = mutation({
    args: {
        title: v.string(),
        description: v.optional(v.string()),
        startTime: v.number(),
        endTime:v.optional(v.number()),
        status:v.string(),
        streamCalledId: v.string(),
        candidateId: v.string(),
        interviewerId: v.string(),
    },
    handler: async (ctx, args) => {
        const identity = await ctx.auth.getUserIdentity();
        if (!identity) {
            throw new Error("Unauthorized");
        }
        return await ctx.db.insert("interviews" ,args,
        );
    },
})

export const updateInterviewStatus = mutation({
    args:{
        interviewId: v.id("interviews"),
        status: v.string(),
    },
    handler: async (ctx, args) => {
        return await ctx.db.patch(args.interviewId, {
            status: args.status,
        });
    },
})