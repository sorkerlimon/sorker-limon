---
title: "If you cannot trace the task, you cannot eval it"
seoTitle: "LLM Evals and Observability"
excerpt: "Score agents on real tasks and keep a trace of each tool call, input, and cost. Evals gate the release. Traces explain the next day's failure."
date: "2026-12-02"
updated: "2026-12-10"
category: "Agentic AI"
primaryKeyword: "LLM observability"
keywords:
  - "LLM observability"
  - "agent evals"
  - "tracing"
  - "OpenTelemetry"
  - "release gates"
takeaways:
  - "An eval is a fixed set of tasks with a written pass bar, run before release."
  - "A trace should show the tool, the redacted input, the result, and the cost."
  - "Judge the action, not how fluent the paragraph sounds."
  - "Keep the cases that failed. They are the next version of the suite."
faq:
  - question: "What is an eval for an agent?"
    answer: "A repeatable set of tasks, including hostile ones, with an outcome you can mark pass or fail. It is closer to a test suite than to a vibe check."
  - question: "What should a trace contain?"
    answer: "The agent identity, each tool call, redacted arguments, the result, latency, and token or cost figures. A person should be able to replay the decision."
  - question: "Do I need a special vendor?"
    answer: "No. OpenTelemetry's GenAI semantic conventions are a way to name spans without locking the trace to one product. A structured log is enough to start."
  - question: "How often should the suite run?"
    answer: "On every change to the prompt, the tool list, or the model, the same way unit tests run on a pull request."
sources:
  - label: "OpenTelemetry, semantic conventions for generative AI"
    href: "https://opentelemetry.io/docs/specs/semconv/gen-ai/"
  - label: "OWASP, LLM01:2025 Prompt Injection"
    href: "https://genai.owasp.org/llmrisk/llm01-prompt-injection/"
  - label: "NIST AI Risk Management Framework"
    href: "https://www.nist.gov/itl/ai-risk-management-framework"
---

A demo that looks right once is not a release process. Agents change when the prompt changes, when a tool description changes, and when the model behind the API changes. You need two habits. An eval decides whether this version is allowed out. A trace explains the run that already happened. Neither replaces the other. The [secure gateway](/work/secure-llm-gateway) exists partly so those two habits have a single place to attach.

## Write the bar before you tune the prompt

Pick tasks you have already done by hand. Twenty is enough to start if they are real. Include the boring path and the path that should refuse. For each task, write the outcome you will accept: the tool that should be called, the tool that must not be called, and the fact the answer must contain. Score that. Do not score whether the prose sounds like you.

OWASP's prompt-injection guidance is a reason to put hostile tasks in the same suite. A page, a ticket, or a file can carry an instruction. If the suite never includes that case, the first time you see it will be in production. The note on [securing tools](/blog/secure-ai-agents) is the control. The eval is how you notice the control failed.

NIST's AI Risk Management Framework asks teams to measure. An eval suite is a concrete way to measure an agent without pretending a single metric captures safety. Keep the pass bar in version control next to the prompt.

## Trace the run so Tuesday is debuggable

When a task fails, you need the path, not a screenshot of the final paragraph. Record the agent identity, the model, each tool name, the arguments with secrets removed, the tool result, the latency, and enough token or cost data to see a loop. OpenTelemetry publishes semantic conventions for generative AI calls so traces from different libraries can use the same names. You can adopt the names even if you start with a plain structured log.

I want to replay a bad answer without calling the model again. Store the prompt class, the tool trace, and the output. That is also what an incident needs. The [incident-response agent](/work/ai-incident-response-agent) is only useful if the timeline it drafts comes from these traces, not from a person's memory.

## Run the suite where code already runs

Hook the eval to the same pull request that changes the prompt, the tool list, or the pinned model. A red suite blocks the release the way a failed test blocks a build. Do not wait for a quarterly review. Agents drift faster than that.

Separate the offline suite from the live sample. The suite is the gate. The live sample is how you notice a new kind of failure and add it to the suite. Every production miss should become a case, or you will meet it twice.

## Read cost and quality together

A trace that ignores tokens will miss the failure mode where the agent is "right" and unaffordable. Read this with the note on [cloud cost](/blog/ai-cloud-cost-ops). Retries per task belong on the same board as pass rate. A jump in either one is a reason to stop the rollout, not a reason to add another tool.

## Build the first suite without a platform

You can start in a folder. Each case is a fixture: the input the agent will see, and a small checker. The checker can be code. It does not need to be another model. Did the run call this tool? Did it avoid that one? Does the output contain this identifier and not that secret? Models that grade models are useful later, and they are a second system to eval. Code checks are enough to stop the obvious misses.

Store the trace beside the case when a live run fails. Redact secrets before you commit the fixture. A suite that leaks production data is not a quality program. The [gateway](/work/secure-llm-gateway) is a reasonable place to redact, because the call is already funneled. If you do not have a gateway yet, redact in the logger and test that a known token does not appear in the file you saved.

Name the spans the way OpenTelemetry's generative AI conventions name them if you can, even in a homegrown log. The value is not the library. The value is that the next person, or the next tool, can find the model call and the tool call without learning your private dialect. When the [incident agent](/work/ai-incident-response-agent) drafts a timeline, it should be reading these names.

Sample live traffic on purpose, not only when someone complains. A small daily sample of traces, read by the owner, catches the failure mode the suite has not imagined yet. Write one new case from that sample each week you find something new, and write nothing when the week is quiet. Quiet weeks are allowed. The goal is a suite that grows from real misses, which is also how the [security cases](/blog/secure-ai-agents) stay tied to the system you run instead of to a generic list of attacks copied from a slide.

## Keep the suite honest

Do not delete a failing case to make a release. Mark the release blocked or change the system until the case passes. Add a note when you change the bar on purpose, so a quieter bar is a reviewed decision and not an accident. NIST's measure function is undermined if the only cases left are the ones the system already passes. The suite is supposed to be slightly uncomfortable. That discomfort is the point.

Read the pass rate next to the [cost numbers](/blog/ai-cloud-cost-ops). A green suite that doubled the tokens per task is not an automatic ship. It is a tradeoff to write down. Shipping both the quality and the bill is how the system stays operable after the launch week.

Review a trace in the same week you write the suite. Pick one failed task and read it with someone who did not build the agent. If they cannot tell what the agent decided, the trace is incomplete, no matter how many fields you stored. Add the missing field and rerun that case. This is slower than buying a dashboard and faster than arguing from memory during an incident. The [pipeline agent](/work/devsecops-pipeline-agent) should leave the same kind of trace on a security decision: finding, checks, and the draft it opened. A decision you cannot reconstruct is a decision you cannot defend.

## FAQ

### What is an agent eval?

A fixed set of tasks, including cases that should refuse, with a written pass or fail. It behaves like a test suite.

### What belongs in a trace?

Identity, tool name, redacted arguments, result, latency, and cost or token counts. A person should be able to replay the choice.

### Do I need a tracing vendor?

No. OpenTelemetry's GenAI conventions are a shared vocabulary. A structured log is a valid start.

### When does the suite run?

On every change to the prompt, the tools, or the model, in the same pipeline as your other tests.
