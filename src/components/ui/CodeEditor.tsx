"use client"

import { CODING_QUESTIONS, LANGUAGES, type CodeLanguage } from "@/constants"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"
import { cn } from "@/lib/utils"
import { AlertCircle, BookOpen, Code2, Lightbulb } from "lucide-react"
import dynamic from "next/dynamic"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full min-h-[200px] items-center justify-center bg-muted/30 text-sm text-muted-foreground">
      Loading editor…
    </div>
  ),
})

const LANGUAGE_BADGE: Record<
  CodeLanguage,
  { short: string; className: string }
> = {
  javascript: {
    short: "JS",
    className:
      "bg-amber-500/15 text-amber-800 dark:text-amber-300 ring-amber-500/25",
  },
  python: {
    short: "Py",
    className: "bg-blue-500/15 text-blue-800 dark:text-blue-300 ring-blue-500/25",
  },
  java: {
    short: "Ja",
    className:
      "bg-orange-500/15 text-orange-800 dark:text-orange-300 ring-orange-500/25",
  },
}

function LanguageBadge({ lang }: { lang: CodeLanguage }) {
  const b = LANGUAGE_BADGE[lang]
  return (
    <span
      className={cn(
        "inline-flex size-7 shrink-0 items-center justify-center rounded-md text-[10px] font-bold ring-1 ring-inset",
        b.className
      )}
      aria-hidden
    >
      {b.short}
    </span>
  )
}

export function CodeEditor() {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [selectedQuestion, setSelectedQuestion] = useState(
    () => CODING_QUESTIONS[0]!
  )
  const [language, setLanguage] = useState<CodeLanguage>(
    () => LANGUAGES[0]!.id
  )
  const [code, setCode] = useState(selectedQuestion.starterCode[language])

  useEffect(() => {
    setMounted(true)
  }, [])

  const editorTheme =
    !mounted || resolvedTheme === "dark" ? "vs-dark" : "light"

  const handleQuestionChange = (questionId: string | null) => {
    if (!questionId) return
    const question = CODING_QUESTIONS.find((q) => q.id === questionId)
    if (!question) return
    setSelectedQuestion(question)
    setCode(question.starterCode[language])
  }

  const handleLanguageChange = (newLanguage: string | null) => {
    if (!newLanguage) return
    const lang = newLanguage as CodeLanguage
    setLanguage(lang)
    setCode(selectedQuestion.starterCode[lang])
  }

  return (
    <div
      className={cn(
        "relative z-0 flex h-full min-h-0 min-w-0 flex-col overflow-hidden rounded-2xl border border-border/40 bg-card/70 shadow-xl ring-1 ring-black/5 backdrop-blur-xl",
        "dark:bg-card/50 dark:ring-white/10 sm:rounded-r-2xl sm:border-l-0"
      )}
    >
      <div className="flex shrink-0 items-center gap-2 border-b border-border/40 bg-linear-to-b from-muted/30 to-transparent px-3 py-2 sm:px-4">
        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary shadow-sm ring-1 ring-primary/10 sm:size-9">
          <Code2 className="size-3.5 sm:size-4" aria-hidden />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-tight sm:text-sm">Interview workspace</p>
          <p className="text-[11px] text-muted-foreground sm:text-xs">
            Drag splitters — camera has priority
          </p>
        </div>
      </div>

      <ResizablePanelGroup orientation="vertical" className="min-h-0 flex-1">
        <ResizablePanel
          defaultSize="30%"
          minSize="12%"
          maxSize="55%"
          className="min-h-0 min-w-0"
        >
          <ScrollArea className="h-full min-h-0 max-h-full">
            <div className="p-3 sm:p-4">
              <div className="mx-auto max-w-2xl space-y-3 sm:space-y-4">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="min-w-0 space-y-1">
                    <h2 className="text-balance text-xl font-semibold tracking-tight sm:text-2xl">
                      {selectedQuestion.title}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Choose a problem and language, then solve it live.
                    </p>
                  </div>
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
                    <Select
                      modal={false}
                      value={selectedQuestion.id}
                      onValueChange={handleQuestionChange}
                    >
                      <SelectTrigger className="w-full min-w-40 sm:w-[200px]">
                        <SelectValue placeholder="Select question" />
                      </SelectTrigger>
                      <SelectContent>
                        {CODING_QUESTIONS.map((q) => (
                          <SelectItem key={q.id} value={q.id}>
                            {q.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    <Select
                      modal={false}
                      value={language}
                      onValueChange={handleLanguageChange}
                    >
                      <SelectTrigger className="w-full min-w-40 sm:w-[170px]">
                        <SelectValue placeholder="Language" />
                      </SelectTrigger>
                      <SelectContent>
                        {LANGUAGES.map((lang) => (
                          <SelectItem key={lang.id} value={lang.id}>
                            <LanguageBadge lang={lang.id} />
                            {lang.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Card className="border-border/60 shadow-sm">
                  <CardHeader className="flex flex-row items-center gap-2 pb-3">
                    <BookOpen className="size-5 text-primary/80" aria-hidden />
                    <CardTitle className="text-base">Problem description</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm leading-relaxed text-muted-foreground">
                    <p className="whitespace-pre-line text-foreground/90">
                      {selectedQuestion.description}
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-border/60 shadow-sm">
                  <CardHeader className="flex flex-row items-center gap-2 pb-3">
                    <Lightbulb
                      className="size-5 text-amber-500 dark:text-amber-400"
                      aria-hidden
                    />
                    <CardTitle className="text-base">Examples</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4 rounded-lg border border-border/60 bg-muted/20 p-4">
                      {selectedQuestion.examples.map((example, index) => (
                        <div key={index} className="space-y-2">
                          <p className="text-sm font-medium">
                            Example {index + 1}
                          </p>
                          <pre className="overflow-x-auto rounded-lg bg-muted/50 p-3 font-mono text-xs leading-relaxed sm:text-sm">
                            <div>Input: {example.input}</div>
                            <div>Output: {example.output}</div>
                            {example.explanation ? (
                              <div className="pt-2 text-muted-foreground">
                                Explanation: {example.explanation}
                              </div>
                            ) : null}
                          </pre>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {selectedQuestion.constraints?.length ? (
                  <Card className="border-border/60 shadow-sm">
                    <CardHeader className="flex flex-row items-center gap-2 pb-3">
                      <AlertCircle
                        className="size-5 text-sky-600 dark:text-sky-400"
                        aria-hidden
                      />
                      <CardTitle className="text-base">Constraints</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="list-inside list-disc space-y-1.5 text-sm marker:text-muted-foreground">
                        {selectedQuestion.constraints.map((constraint, index) => (
                          <li key={index} className="text-muted-foreground">
                            {constraint}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ) : null}
              </div>
            </div>
          </ScrollArea>
        </ResizablePanel>

        <ResizableHandle withHandle className="relative z-10 shrink-0" />

        <ResizablePanel
          defaultSize="70%"
          minSize="28%"
          maxSize="88%"
          className="flex min-h-0 min-w-0 flex-col"
        >
          <div className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden border-t border-border/40 bg-muted/15">
            <div className="relative min-h-[120px] min-w-0 flex-1 overflow-hidden">
              <MonacoEditor
                height="100%"
                language={language}
                theme={editorTheme}
                value={code}
                onChange={(value) => setCode(value ?? "")}
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  lineNumbers: "on",
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                  padding: { top: 12, bottom: 12 },
                  wordWrap: "on",
                  wrappingIndent: "indent",
                  tabSize: 2,
                }}
              />
            </div>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}
