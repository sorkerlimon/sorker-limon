---
title: "Let agents draft the fix. Keep people on the merge."
seoTitle: "Agentic DevSecOps in CI/CD"
excerpt: "How to use agents in CI and security pipelines without giving them the merge button: identity, draft pull requests, and the same reviews as human code."
date: "2026-12-08"
updated: "2026-12-10"
category: "DevSecOps"
primaryKeyword: "agentic DevSecOps"
keywords:
  - "agentic DevSecOps"
  - "AI in CI/CD"
  - "security pull requests"
  - "least privilege runners"
  - "pipeline policy"
takeaways:
  - "An agent may open a draft pull request. It does not merge it."
  - "The remediation identity can read code and open PRs, not production secrets."
  - "Re-run the scanner and the tests. A fix that disables the rule is a failure."
  - "Review the first weeks by hand and measure time-to-fix, not PR count."
faq:
  - question: "Should an agent merge security fixes?"
    answer: "Not at the start. Let it open a draft pull request and pass the same reviews and branch protection as any other change."
  - question: "What permissions does a fix agent need?"
    answer: "Read access to the repository and permission to open pull requests. It should not push to protected branches or read production secrets."
  - question: "How do I know the fix is real?"
    answer: "Run the same scanner, tests, and policy checks again. If the change only turns a rule off, fail the pipeline."
  - question: "Where do hostile instructions show up?"
    answer: "In code, issue text, and pull request comments. Treat that text as untrusted and keep the allow and deny rules in the pipeline, not in the prompt."
sources:
  - label: "OWASP, LLM01:2025 Prompt Injection"
    href: "https://genai.owasp.org/llmrisk/llm01-prompt-injection/"
  - label: "MCP specification, tool safety (2025-11-25)"
    href: "https://modelcontextprotocol.io/specification/2025-11-25/server/tools"
  - label: "NIST AI Risk Management Framework"
    href: "https://www.nist.gov/itl/ai-risk-management-framework"
---

Security teams already have a backlog. Agents make both sides louder: they write more code, and they can also draft more fixes. The useful version of that is narrow. An agent investigates a finding, proposes a patch, and opens a draft pull request. A person still owns the merge. This is the rollout I trust, and it is the idea behind the [DevSecOps pipeline agent](/work/devsecops-pipeline-agent).

## The pipeline is the control

A prompt is not a policy. The pipeline is. Branch protection, required reviews, and status checks already exist for human code. The agent uses those same gates. If a teammate cannot skip them, the agent cannot skip them either.

OWASP describes prompt injection as a way for untrusted text to change what a model does, including calls into connected systems. In a repository, that text is the diff, the issue, and the review comment. Assume any of it can try to steer the agent. The countermeasure is not a clever sentence in the system prompt. The countermeasure is that the agent cannot push to the protected branch, and the scanner runs again on the result.

## A separate identity for the fixer

Create an identity that can read the code and open pull requests. Do not give it a path to production secrets, cloud admin, or the credentials the deploy job uses. Run it on a runner with tight egress. If the agent is tricked, the blast radius is a bad pull request, not a leaked key.

The MCP tools specification says servers must validate inputs, enforce access control, rate-limit calls, and sanitize outputs, and that clients should confirm sensitive operations and log tool use. Even if your fixer is not an MCP server, copy those four habits. Validate the patch. Limit how often it runs. Log the finding id, the files it touched, and the checks it re-ran.

## Make the fix prove itself

A useful fix closes the finding without turning the rule off. Re-run the scanner, the tests, and the policy checks you already trust. If the only change is a suppression comment, fail the job and leave the finding open. I would rather keep a noisy alert than merge a silent one.

Order the work by how exposed it is, not only by a generic severity label. A finding on a public endpoint with no authentication and sensitive data comes before a best-practice warning in a test file. The [zero-trust Kubernetes work](/work/zero-trust-kubernetes) is the same instinct at the cluster: default deny, then allow the paths you can name.

## Roll it out on one repository

Pick one repo with a backlog you understand. Turn the agent on in draft-only mode. For a few weeks, read every pull request yourself. Track three things: how many fixes you accepted unchanged, how many broke a test or reopened the alert, and how long the accepted ones took to merge. Widen the rollout only when those numbers are boring in a good way.

NIST's AI Risk Management Framework is a useful reminder to measure. A pile of pull requests is not a measure. Time-to-fix and the rate of bad fixes are measures. If the agent does not shorten the real fix, it is just another inbox.

## What stays human

People still decide what reaches production. The agent can clear the blank page. It should not be the only reviewer, and it should not hold the credential that deploys. Pair this with the notes on [shipping agents](/blog/ai-agents-in-production) and on [keeping tools honest](/blog/secure-ai-agents). The pipeline, the identity, and the re-scan are the product. The model is the draft.

## What I want in the pull request body

The draft should say which finding it claims to close, which files it touched, and which checks it re-ran. A reviewer should not have to reverse the agent's intention from a diff alone. If the body is a vague "fixed security issues", send it back. The point of an agent in this loop is to save the blank page, not to hide the reasoning. Link the finding id. Paste the scanner result from before and after. If the after result is missing, the pull request is not ready for a person.

I also want the agent to refuse work it cannot prove. When the finding is in a language or a framework the tests do not cover, the honest output is a comment on the finding, not a guess that happens to compile. A wrong patch that is fluent is more expensive than a skipped one, because a reviewer may trust the tone. This is the same reason the [evals note](/blog/llm-evals-observability) says to score the action. In a pipeline, the action is the diff plus the re-scan.

Keep the agent away from the deploy job's environment. I have seen remediation bots mounted into the same runner that holds cloud keys, because that runner was "the one that already works". That shortcut collapses the control. Build a smaller runner. Give it source and the package mirror it needs. Do not give it the production role. If a poisoned comment tells it to curl a secret out, the curl should fail because the network and the role are absent, not because the prompt asked it to behave.

## After the first month

Read the three numbers again: accepted unchanged, broke a test or reopened an alert, and time to merge. Talk about them in the same meeting where you talk about flaky tests. If the agent is creating review load without shortening the real fixes, narrow it further or turn it off. An agent that is hard to retract is a failed rollout even if the demo looked good. Pair the review with the [cloud cost note](/blog/ai-cloud-cost-ops) if the fixer is also burning model spend on low-value findings. Severity theater plus an eager agent is how you buy a large bill and a tired review queue.

Document the runner the agent uses the same way you document a production service. Who can change its workflow file, which network it can reach, and which identity it assumes should be visible in the repository, not in a private note. A pipeline control that only one person understands will be bypassed the first time that person is away. I keep the workflow small enough to read in one sitting. If the remediation job needs a diagram, it has grown past the draft-only promise and needs to be cut back before it is allowed near more repositories.

## FAQ

### Should an agent merge security fixes?

Not at the start. It opens a draft pull request and faces the same reviews and branch protection as human code.

### What permissions does the fixer need?

Read access to the repo and permission to open pull requests. It does not push to protected branches or read production secrets.

### How do I know the fix is real?

Run the scanner, the tests, and the policy checks again. A change that only disables a rule fails.

### Where do hostile instructions hide?

In code, issues, and pull request comments. Keep allow and deny rules in the pipeline, not in the prompt.
