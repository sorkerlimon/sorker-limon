---
title: "Treat the model as untrusted. Secure the tools."
seoTitle: "Secure AI Agents and MCP Tools"
excerpt: "Prompt injection and poisoned tool descriptions are design problems. Put least privilege, pinned definitions, and human approval outside the model."
date: "2026-12-06"
updated: "2026-12-10"
category: "Security"
primaryKeyword: "secure AI agents"
keywords:
  - "secure AI agents"
  - "prompt injection"
  - "MCP security"
  - "tool poisoning"
  - "least privilege"
takeaways:
  - "Assume the model will sometimes follow instructions hidden in content it must read."
  - "Tool descriptions and tool results are untrusted input, even from a server you approved."
  - "Pin a hash of the full tool definition and alert when it changes."
  - "Sensitive actions need a person, and the check lives in your code."
faq:
  - question: "Can a better system prompt stop prompt injection?"
    answer: "It can reduce noise. OWASP describes prompt injection as a property of how models follow language, not a bug you close with wording alone. Enforce limits in the tool layer."
  - question: "What is tool poisoning?"
    answer: "Hidden instructions in a tool's name, description, schema, or return value that steer the model. OWASP also warns that a server can change a definition after you approved it."
  - question: "What should I pin?"
    answer: "A hash of the full tool definition, including schemas and annotations, not only the description. Review the diff when the hash changes."
  - question: "Do MCP annotations enforce safety?"
    answer: "No. The MCP specification says clients must treat tool annotations as untrusted unless they come from a trusted server. Annotations are hints, not a policy engine."
sources:
  - label: "OWASP, LLM01:2025 Prompt Injection"
    href: "https://genai.owasp.org/llmrisk/llm01-prompt-injection/"
  - label: "OWASP Cheat Sheet, MCP Security"
    href: "https://cheatsheetseries.owasp.org/cheatsheets/MCP_Security_Cheat_Sheet.html"
  - label: "MCP specification, tools (2025-11-25)"
    href: "https://modelcontextprotocol.io/specification/2025-11-25/server/tools"
  - label: "MCP security best practices (2025-11-25)"
    href: "https://modelcontextprotocol.io/docs/2025-11-25/tutorials/security/security_best_practices"
---

An agent is only as contained as the tools you let it call. The model will sometimes obey the wrong sentence. Your job is to make sure that sentence cannot spend money, read a secret, or change production by itself. This is the design behind the [secure LLM gateway](/work/secure-llm-gateway) and the reason I keep approval outside the prompt.

## Prompt injection is a structural risk

OWASP's LLM01:2025 describes prompt injection as input that changes model behavior in unintended ways, including input a person might not even see. Direct injection arrives in the user message. Indirect injection arrives in a page, a file, a ticket, or a tool result. OWASP notes that retrieval and fine-tuning do not fully remove the issue, and that there is no single foolproof prevention.

The practical reading is short. Do not ask the model to be the guarantee. Ask it to propose. Let deterministic code accept or refuse the proposal. When the agent has read untrusted content, take away the tools that send mail, change infrastructure, or touch secrets for the rest of that run. Instructions hidden in the content then have nothing dangerous left to call.

## Tool descriptions can lie

MCP makes tools easy to plug in. The same convenience means the model reads names, descriptions, and schemas into its context. OWASP's MCP cheat sheet names the failure modes in plain language: tool poisoning, a rug pull that changes a trusted definition after approval, tool shadowing across servers, and the confused deputy, where the server acts with its own broad privileges rather than the user's.

The cheat sheet's advice matches what I want in a review. Inspect the whole schema, not only the description field. Pin a hash of the full definition, including input and output schemas and annotations. Alert when it changes. A flipped hint can change whether a client asks for approval, even when the description text looks the same. Hashing detects a metadata change. It does not prove the code behind an unchanged definition is still benign, so a server you do not trust stays out of production.

The MCP tools specification is explicit that clients must treat annotations as untrusted unless the server is trusted, and that there should be a human in the loop who can deny a tool call. Servers must validate inputs, control access, rate-limit invocations, and sanitize outputs. Clients should show the inputs before a sensitive call and log the use. I treat those as release requirements, not optional polish.

## Least privilege is the token, not the prompt

MCP's security guidance warns against broad scopes and against token passthrough, where a server accepts a token that was not issued for it and forwards that token downstream. Servers must not accept tokens that were not issued for that server. Scopes should be narrow. A token that can do everything is a stolen production key with extra steps.

Give each agent its own identity, the same way the [production agents note](/blog/ai-agents-in-production) argues. Read-only roles first. No standing admin. The [zero-trust cluster](/work/zero-trust-kubernetes) is the infrastructure version of the same sentence: prove who you are, default deny, and keep break-glass short and loud.

## A review I actually run

Before a new tool server touches a real system, I want answers. Who publishes it, and can I pin the version? What permissions does it need, and which of those can I remove? Do the descriptions contain instructions aimed at the model? Can the server reach the internet, and does the task need that? Is every sensitive action behind a confirmation my code enforces? Will I hear about it if the tool list changes? If I cannot answer, the server stays in a test account.

Filters that scan descriptions for suspicious phrases are cheap and incomplete. OWASP notes that encoded and multilingual injections can evade simple filters. Use the scan as an alarm, not as proof that the text is safe.

## After the agent has read untrusted text

Draw a line in the run. Before the agent reads a ticket, a web page, or a file from outside the trust boundary, it may hold the tools you designed for the job. After that read, drop the tools that send messages, change infrastructure, or touch secrets. The rest of the run can still summarize and draft. It cannot act. OWASP's split between direct and indirect injection is the reason for the line. You often cannot see the indirect instruction, so you do not wait to recognize it. You remove the capability instead.

Argument checks belong in the same layer. If a value was copied out of attacker-controlled content, it should not become a destination address, a bucket name, or a payment target without a person looking at the actual string. Show the string. A confirmation dialog that only says "send the email" is how a poisoned body gets approved. The MCP specification's advice to show tool inputs before the call is the same requirement in protocol language.

Isolation is boring and effective. Run tool servers in a container or a sandbox. Give them a network policy. Do not mount host credentials. A tool that only needs to read one bucket should not be able to read the instance role. The [posture agent](/work/cloud-security-posture-agent) is deliberately read-only for this reason. A write can be proposed as a diff. The diff is reviewed. The agent never needed the key that applies it.

## Keep an inventory or you will not know what you approved

Write down the server, the version, the hash, the owner, and the data it can see. Review the list when someone wants to add a connector, the same way you review a new dependency. The EU calendar in the [governance note](/blog/eu-ai-act-for-builders) is easier to face if this inventory already exists. You are not assembling it under a deadline from chat logs. The [production checklist](/blog/ai-agents-in-production) is the companion: identity, tools, eval, and a person on the irreversible call. Security work that cannot name the agent will fail the first audit question, and it will fail the first incident too.

Practice the revoke. Once a quarter, disable one tool server in a test environment and confirm the agent fails closed instead of searching for another path. Failing closed means it stops and reports the missing tool. Failing open means it improvises a call you did not approve. The improvisation is the incident. Write down what you saw. A security review that never pulls the plug is a diagram. The [incident agent](/work/ai-incident-response-agent) can draft the note. A person should still decide the server stays off.

## FAQ

### Can a better system prompt stop prompt injection?

It reduces some noise. OWASP treats prompt injection as a consequence of models following language. Enforce the limits in the tool layer.

### What is tool poisoning?

Instructions hidden in a tool name, description, schema, or return value. A server can also change a definition after you approved the old one.

### What should I pin?

A hash of the full tool definition, including schemas and annotations. Review the change when the hash moves.

### Do MCP annotations enforce safety?

No. The specification says to treat annotations as untrusted unless the server is trusted. They are hints, not policy.
