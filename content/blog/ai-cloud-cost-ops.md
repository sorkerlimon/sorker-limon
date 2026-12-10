---
title: "Treat agent spend like any other infrastructure cost"
seoTitle: "Control Cloud Cost of AI Agents"
excerpt: "Agents multiply model and cloud calls. Put a budget on each run, route easy steps to smaller models, and measure the cost of each finished task."
date: "2026-12-04"
updated: "2026-12-10"
category: "Infrastructure"
primaryKeyword: "AI cloud cost"
keywords:
  - "AI cloud cost"
  - "agent budgets"
  - "FinOps"
  - "inference cost"
  - "infrastructure ops"
takeaways:
  - "Put a limit on steps, time, and retries for every agent run."
  - "Use a smaller model for routing and extraction. Save the large model for the hard step."
  - "Measure cost per completed task, not cost per request."
  - "A retry loop is both a bill and a reliability incident."
faq:
  - question: "Why do agents cost more than a single prompt?"
    answer: "An agent plans, calls tools, reads results, and often tries again. Each step is another model call or another cloud API call."
  - question: "What limit should I set first?"
    answer: "A maximum number of steps and a maximum runtime. Without those, a loop can run until a quota or a credit card stops it."
  - question: "Does a cheaper model always win?"
    answer: "No. A cheap model that causes three retries can cost more than one careful call. Judge the finished task."
  - question: "How does this relate to FinOps?"
    answer: "FinOps asks you to see spend, assign an owner, and decide what a unit of value costs. For agents, the unit is a completed task."
sources:
  - label: "FinOps Foundation, What is FinOps"
    href: "https://www.finops.org/introduction/what-is-finops/"
  - label: "NIST AI Risk Management Framework"
    href: "https://www.nist.gov/itl/ai-risk-management-framework"
  - label: "MCP tools specification, rate limits (2025-11-25)"
    href: "https://modelcontextprotocol.io/specification/2025-11-25/server/tools"
---

For two years a lot of teams treated model calls as a rounding error. Agents change the shape of the bill. One user action can become a chain of calls: plan, tool, read, retry. Cloud APIs sit on the same chain. If you cannot say what one finished task costs, you cannot price the service or explain the invoice. This is infrastructure work, close to the [posture agent](/work/cloud-security-posture-agent) that reads an account before it proposes a change.

## Name the unit

FinOps, as the FinOps Foundation describes it, is the practice of bringing financial accountability to cloud spend so teams can make tradeoffs. The useful unit for an agent is not the request. It is the completed task. "Alert triaged", "pull request drafted", "posture diff opened". Count tokens, tool calls, retries, and cloud API calls against that unit.

I want four numbers on one small board: tokens per task, tool calls per task, retries per task, and spend per day per agent. When one of them jumps, the cause is usually a loop, a prompt that pastes too much context, or a model that is larger than the step.

## Stop the loop first

The MCP tools specification tells servers to rate-limit invocations. Take the same idea up a level. Every run gets a maximum number of steps, a maximum duration, and a maximum number of retries. When the budget is spent, the run stops and a person sees the trace. An infinite loop is a cost problem and an operations problem. The [incident agent](/work/ai-incident-response-agent) should page a human, not keep talking to itself.

NIST's AI Risk Management Framework asks you to measure risk in the system you actually run. Cost is part of that system. An agent you cannot afford to leave on overnight is not an operational tool yet.

## Route the easy steps

Not every step needs the most capable model. Classification, extraction, and routing can use a smaller one. Save the expensive model for the step that is actually hard. Cache anything the task will ask twice. Send only the context the step needs. A gateway such as the [secure LLM gateway](/work/secure-llm-gateway) is a natural place to enforce both the policy and the budget, because every call already passes through it.

Events beat polling. If the agent wakes up when something changes, it does not spend the night asking whether anything changed. That is the same reason a pipeline should react to a push instead of scanning the repo on a tight loop.

## Design the bill the way you design the control

Put the owner of the agent on the cost dashboard, the same way you put an owner on a cloud account. Review the unit cost when you review the eval. A task that is correct and unaffordable will be turned off. A task that is cheap and wrong will create a different bill, in incidents. Read this next to the note on [evals and traces](/blog/llm-evals-observability). You cannot manage a cost you only see at the end of the month, and you cannot trust a task you never scored.

I do not publish a universal price here. Provider rates move, and a number copied from a blog becomes a lie a month later. The stable rule is the one FinOps already uses for virtual machines: see the spend, name the owner, and decide what the unit is worth.

## A week of practice

Pick one agent that already runs. Add the step cap and the time cap if they are missing. Log tokens and tool calls against the task id you already use for traces. The [evals note](/blog/llm-evals-observability) shows what to store. At the end of the week, compute a rough cost per completed task from the provider invoice and the task count. You do not need a perfect allocation on day one. You need a number the owner recognizes. If the number is a surprise, the next change is to shorten context or to move a step to a smaller model, not to buy a larger commitment you cannot see.

Watch retries. A task that succeeds on the fourth try may look fine in a product demo and ugly on the bill. Cap the retries and surface the trace when the cap hits. The MCP guidance to rate-limit tool calls is the same idea at the server. Apply it to the agent loop as well, or the limit on one tool just moves the loop to another tool.

Reserved capacity and committed cloud spend are a later conversation. They are rational when the unit cost is stable. They are a trap when the agent is still changing every week. I would not sign a long reservation to hide an unbounded loop. Fix the loop, then talk about price. The [pipeline agent](/work/devsecops-pipeline-agent) is a good candidate for this exercise because its task is discrete: one decision per pull request. Discrete tasks are the ones you can price.

Tag the cloud resources the agent creates, when it is allowed to create any, with the agent name and the owner. Untagged spend is how a trial instance becomes a permanent line. The posture work in [/work/cloud-security-posture-agent](/work/cloud-security-posture-agent) is relevant because an agent that can open resources can also open risk. Cost tags and security tags can be the same labels. Review them together. If the agent is not allowed to create resources, say that in the identity policy so the absence is enforced rather than hoped for.

## Say the tradeoff out loud

Sometimes the correct agent is more expensive and still worth it, because it removes a larger operational cost. Say that with the unit cost in the same sentence. "This triage costs this much per alert and replaces this much waiting." FinOps is not a demand to be cheap. It is a demand to choose. Teams that hide the agent bill inside a general API key never get to make the choice. They only get the invoice.

Share the unit cost with the people who change the prompt. A prompt edit that pastes an entire ticket history can double tokens without anyone noticing until the invoice. Put the last week's cost per task in the pull request template for agent changes, next to the eval result. The reviewer should see both. That is a small process, and it does more than a dashboard nobody opens. When the number is missing, the change waits. Waiting is cheaper than discovering the loop in finance.

## FAQ

### Why do agents cost more than one prompt?

They plan, call tools, read the result, and often retry. Each step is another model call or another cloud call.

### What limit should I set first?

A cap on steps and a cap on runtime. Otherwise a loop runs until a quota stops it.

### Is a cheaper model always cheaper?

No. A small model that triggers retries can cost more than one careful call. Measure the finished task.

### How does FinOps fit?

FinOps is accountability for cloud spend. For agents, assign an owner and a cost per completed task.
