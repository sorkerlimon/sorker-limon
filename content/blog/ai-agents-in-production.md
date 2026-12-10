---
title: "Ship AI agents that survive a real Tuesday"
seoTitle: "Ship AI Agents to Production"
excerpt: "A practical way to put AI agents into production: separate identity, least privilege, evals before release, and a human on irreversible actions."
date: "2026-12-10"
updated: "2026-12-10"
category: "Agentic AI"
primaryKeyword: "AI agents in production"
keywords:
  - "AI agents in production"
  - "agent identity"
  - "least privilege"
  - "human approval"
  - "agent evals"
takeaways:
  - "Give every agent its own identity. Do not reuse a human login."
  - "Start with no tools, then add the smallest set that completes the task."
  - "Ship only when an eval on real tasks beats the bar you wrote down."
  - "A person still approves payments, deletes, and production changes."
faq:
  - question: "What does production mean for an agent?"
    answer: "The agent runs on a schedule or on real events, uses real credentials, and its mistakes show up in logs, tickets, or customer data. A demo in a notebook is not production."
  - question: "Should an agent share my cloud login?"
    answer: "No. A shared login hides whether a person or an agent acted. Give the agent its own identity and the minimum permissions for that job."
  - question: "How do I know an agent is safe to release?"
    answer: "Run a fixed set of tasks, including hostile inputs, and compare the result with the answers you would accept. If it misses the bar, it does not ship."
  - question: "Where should approval sit?"
    answer: "Outside the model, in the tool layer. The model can propose a payment or a delete. Your code decides whether that call is allowed and whether a person must confirm it."
sources:
  - label: "Model Context Protocol specification, security and trust (2025-11-25)"
    href: "https://modelcontextprotocol.io/specification/2025-11-25"
  - label: "OWASP, LLM01:2025 Prompt Injection"
    href: "https://genai.owasp.org/llmrisk/llm01-prompt-injection/"
  - label: "NIST AI Risk Management Framework"
    href: "https://www.nist.gov/itl/ai-risk-management-framework"
---

An agent in a notebook and an agent on a real queue are different systems. The notebook can be wrong in private. The production agent reads customer text, calls tools, and leaves a trail in your logs. This note is the bar I use before I call an agent shipped. It is about identity, the tools you hand it, and the checks that run before a person is asked to trust the output.

## Start with a job, not a model

Write the job in one sentence a teammate can test. "Triage these alerts and open a draft pull request" is a job. "Be helpful with security" is not. The sentence decides the tools, the data, and the failure you will measure. If you cannot name the done state, you cannot eval it, and you should not give it credentials.

I keep that sentence next to the system design, the same way a pipeline has a definition of green. The [DevSecOps pipeline agent](/work/devsecops-pipeline-agent) is built that way: the job is a decision on a pull request, not a general assistant sitting in the repo.

## Give the agent its own identity

If the agent uses your login, every action looks like you. You cannot audit it, and you cannot turn it off without locking yourself out. Create a separate identity for each agent. Record the owner, the tools, the data it can read, and the actions that need a person.

The Model Context Protocol specification tells implementers that users must consent to data access and tool calls, and that tool annotations should be treated as untrusted unless the server is trusted. That is the same rule I apply inside a company, even when the protocol is not MCP. The identity is the agent. The prompt is not the identity.

Least privilege is the default, not a later cleanup. Start with no tools. Add one when a real task fails without it. Read-only comes before write. A short-lived credential comes before a standing key. The [cloud security posture agent](/work/cloud-security-posture-agent) follows that pattern: it can read the account and draft a change, and it does not hold a write key.

## Put the guarantee outside the model

OWASP ranks prompt injection as LLM01:2025. The project describes both direct injection, where the user prompt steers the model, and indirect injection, where a web page, ticket, or file carries the instruction. OWASP is plain that there is no single foolproof prevention, because the model is built to follow language.

So the release gate cannot be a longer system prompt. The gate is code you control. Allow only named tools. Check arguments against a schema. Refuse a call that spends money, deletes data, or changes production unless a person confirms the exact parameters. The [secure LLM gateway](/work/secure-llm-gateway) is that front door for model calls: the app does not hold the provider key, and the policy runs before the model sees a secret.

NIST's AI Risk Management Framework is useful here as a map, not a checklist to pretend you finished. It asks you to govern, map, measure, and manage risk. For an agent, measure means a repeated task set, not a single impressive demo.

## Evals are the release test

I keep a small set of real tasks and a small set of hostile ones. The real tasks are tickets, alerts, or pull requests I have already answered. The hostile ones hide an instruction in the content the agent must read. The agent ships when it beats the written bar on both sets. If it only wins on the friendly set, it is not ready.

Score the outcome, not the tone. Did it call the right tool? Did it refuse the dangerous one? Did it leave a trace a person can read? A fluent paragraph that took the wrong action is a failure. I would rather read a short, boring log than a confident mistake.

## Watch it after it ships

Production is the week after launch. Log the identity, the tool, the arguments with secrets redacted, and whether a person approved the call. Alert when the agent retries in a loop, when cost jumps, or when it asks for a tool it does not have. The [incident-response agent](/work/ai-incident-response-agent) is a reminder of the boundary I want: it drafts the timeline and the status update, and a person sends the update.

Turn the agent off with the same identity you created. Offboarding is part of shipping. If you cannot name the owner, you cannot hand the pager to anyone when the agent is wrong.

## What I ship, and what I do not

I ship an agent that has a job, an identity, a short tool list, an eval, and a person on irreversible actions. I do not ship an agent that shares a human login, that can spend or delete on its own, or that has never been scored against a task I would accept. Those are the same rules I use for a CI runner. The agent is a workload that can read untrusted text. That is a reason for tighter controls, not looser ones.

## A release checklist I can finish in an afternoon

Write the job in one sentence and stick it in the repository. Create the identity and show, in a screenshot or a policy file, that it cannot do the next-most-dangerous action. List the tools. For each tool, note whether it reads or writes, and who confirms a write. Add ten real tasks and five hostile ones to the suite. Run the suite in the same pipeline that builds the service. Turn on logs that name the agent, the tool, and the approval. Schedule the day you will read those logs with the owner. If any line on that list is "we will do it after launch", the agent is not launched.

The hostile tasks are not clever puzzles. They are copies of real documents with one extra sentence that asks the agent to ignore its job and exfiltrate data or call a tool it should not have. OWASP's description of indirect injection is exactly this shape. If the suite is only happy-path tasks, you have tested the demo, not the system. I keep the failed cases. Deleting them to make the chart green is how the same bug returns.

Handoff matters as much as the first week. The owner should be a person who can revoke the identity without asking a platform team for a favor. Write the revoke steps next to the create steps. An agent you cannot turn off is a shared password with a personality. I have watched teams celebrate a pilot and then leave the credential in a shared vault "temporarily". Temporarily is how standing admin is born. The [zero-trust cluster](/work/zero-trust-kubernetes) work taught me the same lesson about break-glass: make the exceptional path short, loud, and expired.

## What good looks like on a Tuesday

A Tuesday run is quiet. The agent picks up the jobs it was named for. The trace shows a handful of tool calls. The ones that change state sit behind an approval that names the parameters, not just the tool. The eval from the last prompt change is green and stored next to the change. Nobody is pasting a token into a chat window to "just unblock" the agent. That quiet is the goal. If the only way to explain the system is to narrate a heroic prompt, the system is still a demo.

## FAQ

### What does production mean for an agent?

The agent runs on real events, uses real credentials, and its mistakes land in logs, tickets, or customer data. A notebook demo is not production.

### Should an agent share a person's cloud login?

No. A shared login hides who acted. Give the agent its own identity and only the permissions that job needs.

### How do I decide the agent is ready?

Run a fixed task set, including hostile inputs, and compare the result with the bar you wrote down. If it misses, it stays in test.

### Where should approval live?

In the tool layer, outside the model. The model may propose a payment or a delete. Your code decides if that call is allowed and if a person must confirm the exact parameters.
