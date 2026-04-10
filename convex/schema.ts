import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";


export default defineSchema({
    users: defineTable({
        clerkId: v.string(),
        name: v.string(),
        email: v.string(),
        image: v.optional(v.string()),
        role:v.union(v.literal("candidate"), v.literal("interviewer")),//candidate or interviewer
    }).index("by_clerkId", ["clerkId"]),


    interviews: defineTable({
        title: v.string(),
        description: v.optional(v.string()),
        startTime: v.number(),
        endTime:v.optional(v.number()),
        status:v.string(),
        streamCalledId: v.string(),
        candidateId: v.string(),
        interviewerId: v.string(),

    }).index("by_candidateId", ["candidateId"]).index("by_stream_call_id", ["streamCalledId"]).index("by_interviewerId", ["interviewerId"]),

    comments: defineTable({
        content: v.string(),
        rating: v.number(),
        interviewId: v.id("interviews"),
        interviewerId: v.id("users"),
    })
        .index("by_interviewId", ["interviewId"])
        .index("by_interviewerId", ["interviewerId"])
        .index("by_rating", ["rating"]),
});
