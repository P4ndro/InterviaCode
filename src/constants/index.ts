import type { LucideIcon } from "lucide-react"
import {
  Calendar,
  LayoutDashboard,
  LogIn,
  Video,
} from "lucide-react"

type InterviewChipVariant =
  | "default"
  | "secondary"
  | "destructive"
  | "outline"
  | "ghost"
  | "link"

export const INTERVIEW_CATEGORY: {
  id: string
  title: string
  variant: InterviewChipVariant
}[] = [
  { id: "technical", title: "Technical", variant: "default" },
  { id: "behavioral", title: "Behavioral", variant: "secondary" },
  { id: "system-design", title: "System design", variant: "outline" },
  { id: "pair-programming", title: "Pair programming", variant: "outline" },
]

type QuickActionColor =
  | "primary"
  | "purple-500"
  | "blue-500"
  | "orange-500"

type QuickActionBase = {
  title: string
  description: string
  icon: LucideIcon
  color: QuickActionColor
  gradient: string
}

export type QuickActionType =
  | (QuickActionBase & { kind: "link"; href: string })
  | (QuickActionBase & { kind: "new-call" })
  | (QuickActionBase & { kind: "join-interview" })

export const QUICK_ACTIONS: QuickActionType[] = [
  {
    kind: "link",
    title: "Dashboard",
    description: "Overview of sessions, activity, and what needs attention.",
    icon: LayoutDashboard,
    color: "primary",
    gradient:
      "from-primary/[0.06] via-transparent to-blue-500/[0.05] dark:from-primary/[0.08]",
    href: "/dashboard",
  },
  {
    kind: "link",
    title: "Schedule",
    description: "Plan interviews, send invites, and keep time zones aligned.",
    icon: Calendar,
    color: "blue-500",
    gradient:
      "from-blue-500/[0.06] via-transparent to-primary/[0.04] dark:from-blue-500/[0.08]",
    href: "/schedule",
  },
  {
    kind: "new-call",
    title: "New meeting",
    description: "Spin up a video room and share the link when you are ready.",
    icon: Video,
    color: "purple-500",
    gradient:
      "from-purple-500/[0.07] via-transparent to-primary/[0.04] dark:from-purple-500/[0.09]",
  },
  {
    kind: "join-interview",
    title: "Join interview",
    description: "Enter a meeting ID or link and jump into the live session.",
    icon: LogIn,
    color: "orange-500",
    gradient:
      "from-orange-500/[0.07] via-transparent to-amber-500/[0.04] dark:from-orange-500/[0.09]",
  },
]

// --- Coding interview panel (Monaco workspace) ---

export type CodeLanguage = "javascript" | "python" | "java"

export const LANGUAGES: { id: CodeLanguage; name: string }[] = [
  { id: "javascript", name: "JavaScript" },
  { id: "python", name: "Python" },
  { id: "java", name: "Java" },
]

export type CodingExample = {
  input: string
  output: string
  explanation?: string
}

export type CodingQuestion = {
  id: string
  title: string
  description: string
  examples: CodingExample[]
  constraints?: string[]
  starterCode: Record<CodeLanguage, string>
}

export const CODING_QUESTIONS: CodingQuestion[] = [
  {
    id: "two-sum",
    title: "Two Sum",
    description:
      "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.\n\nReturn the answer in any order.",
    examples: [
      {
        input: "nums = [2,7,11,15], target = 9",
        output: "[0,1]",
        explanation: "Because nums[0] + nums[1] == 9, we return [0, 1].",
      },
      {
        input: "nums = [3,2,4], target = 6",
        output: "[1,2]",
      },
    ],
    constraints: [
      "2 <= nums.length <= 10^4",
      "-10^9 <= nums[i] <= 10^9",
      "-10^9 <= target <= 10^9",
      "Only one valid answer exists.",
    ],
    starterCode: {
      javascript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function twoSum(nums, target) {
  
}`,
      python: `from typing import List

def two_sum(nums: List[int], target: int) -> List[int]:
    pass
`,
      java: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        
    }
}
`,
    },
  },
  {
    id: "valid-parentheses",
    title: "Valid Parentheses",
    description:
      "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.\n\nA string is valid if:\n- Open brackets are closed by the same type of brackets.\n- Open brackets are closed in the correct order.\n- Every close bracket has a corresponding open bracket of the same type.",
    examples: [
      {
        input: 's = "()"',
        output: "true",
      },
      {
        input: 's = "()[]{}"',
        output: "true",
      },
      {
        input: 's = "(]"',
        output: "false",
      },
    ],
    constraints: ["1 <= s.length <= 10^4", "s consists of parentheses only '()[]{}'."],
    starterCode: {
      javascript: `/**
 * @param {string} s
 * @return {boolean}
 */
function isValid(s) {
  
}`,
      python: `def is_valid(s: str) -> bool:
    pass
`,
      java: `class Solution {
    public boolean isValid(String s) {
        
    }
}
`,
    },
  },
]
