---
title: "The EU AI Act is already in force. Here is the calendar."
seoTitle: "EU AI Act Dates for Builders"
excerpt: "What applies in December 2026 under the EU AI Act: GPAI enforcement, transparency, and the later dates for high-risk systems. A builder's calendar."
date: "2026-11-28"
updated: "2026-12-10"
category: "Security"
primaryKeyword: "EU AI Act"
keywords:
  - "EU AI Act"
  - "GPAI obligations"
  - "AI governance"
  - "high-risk AI"
  - "transparency rules"
takeaways:
  - "GPAI obligations have applied since 2 August 2025, and Commission enforcement powers since 2 August 2026."
  - "Article 50 transparency rules apply from 2 August 2026, with a 2 December 2026 transition for some systems already on the market."
  - "Annex III high-risk rules apply from 2 December 2027. Annex I embedded high-risk rules apply from 2 August 2028."
  - "An agent that drafts and logs its actions is easier to explain than one that shares a human login."
faq:
  - question: "Does the whole AI Act apply in December 2026?"
    answer: "No. The Commission says the Act entered into force on 1 August 2024 and many rules apply from 2 August 2026, while high-risk timelines were extended by the AI Omnibus."
  - question: "When do high-risk rules start?"
    answer: "The Commission's timeline says Annex III high-risk use cases apply from 2 December 2027, and high-risk AI embedded in Annex I products from 2 August 2028."
  - question: "What changed on 2 August 2026 for general-purpose models?"
    answer: "The AI Office's enforcement powers start. Those powers include requesting information, access for evaluations, mitigation measures, and fines. Technical dialogues with providers continue."
  - question: "What should a small team do now?"
    answer: "Know whether you provide a GPAI model or only deploy a system, mark synthetic content where Article 50 asks you to, and keep an inventory of agents, owners, and tools."
sources:
  - label: "European Commission, AI Act policy page"
    href: "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai"
  - label: "AI Act Service Desk, implementation timeline"
    href: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/timeline/timeline-implementation-eu-ai-act"
  - label: "AI Act Service Desk, when enforcement starts"
    href: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/faq/when-does-enforcement-start"
  - label: "European Commission, GPAI guidelines and enforcement"
    href: "https://digital-strategy.ec.europa.eu/en/policies/guidelines-gpai-providers"
---

I am not a lawyer, and this is not legal advice. It is the calendar I keep beside the engineering work, checked against the European Commission's own pages in December 2026. The dates matter because teams keep hearing "the AI Act applies now" and "the AI Act applies later" in the same week. Both can be true, for different articles.

## What the Commission says is already on

The Commission says the AI Act entered into force on 1 August 2024. Prohibited practices and AI literacy obligations have applied since 2 February 2025. Rules for general-purpose AI models, and the governance setup around them, have applied since 2 August 2025. From 2 August 2026, the Commission says the majority of the Act's rules that are in application can be enforced, including transparency rules in Article 50, and including the AI Office's powers over GPAI providers.

The AI Act Service Desk explains the 2 August 2026 change for the most advanced models in practical terms. Providers were already expected to comply during the previous year. What starts is the power to request information, request access to a model for evaluations, require mitigation, and issue fines. The Service Desk also says some enforcement only starts when the underlying rule starts. High-risk rules are the main example.

## What is still ahead

The Commission's policy page, updated to describe the AI Omnibus, says the political agreement was reached on 7 May 2026 and entered into force on 27 July 2026. The result it describes for high-risk systems is a later start, not a cancellation. Rules for high-risk uses in areas such as biometrics, critical infrastructure, education, employment, migration, and justice apply from 2 December 2027. High-risk AI embedded in products covered by Annex I applies from 2 August 2028. The Service Desk timeline matches those two dates.

Two nearer marks sit in December 2026. The timeline says new prohibitions related to non-consensual sexual deepfakes and child sexual abuse material start on 2 December 2026. It also says some providers of systems that were already on the market before 2 August 2026 have until 2 December 2026 to meet the Article 50(2) marking and detection duty. If you generate synthetic content for users in the Union, that date is close enough to read the article itself rather than a summary.

## What I do as an engineer, not as counsel

I separate "we provide a model" from "we deploy a system that calls a model". The GPAI duties described by the Commission sit on providers. Most of my work is on the deploying side: an agent inside a pipeline or a gateway. The engineering that helps either way is dull and useful. Inventory the agents. Name an owner. Record the tools and the data. Log actions under the agent's own identity so you can tell them from a person's. The [production note](/blog/ai-agents-in-production) and the [gateway](/work/secure-llm-gateway) are that inventory in practice.

Transparency is easier when the system already marks its outputs and keeps a trace. The [evals note](/blog/llm-evals-observability) is how I keep the trace. None of this is a substitute for reading the regulation or asking counsel if you place a system on the Union market. It is how I avoid arriving at a deadline with no owner and no logs.

## Read the primary page when a blog disagrees

Secondary write-ups, including this one, go stale. The Commission's AI Act page and the Service Desk timeline are the references I re-open when a date sounds too round. If a vendor tells you every high-risk duty is already enforceable in December 2026, that does not match the timeline the Commission is publishing. If someone tells you nothing applies yet, that does not match the GPAI and transparency dates either.

## A one-page inventory

Make a table with one row per agent. Columns I use: name, owner, job sentence, identity, tools, data it can read, whether it generates content a person might mistake for a human, and where the logs live. That table will not answer every legal question. It will stop the first meeting from being a search through chat history. If a row has no owner, that is the work item. If a row generates synthetic content for people in the Union, put Article 50 on the list to read with counsel, and note the 2 December 2026 transition the Service Desk describes for some systems already placed on the market before 2 August 2026.

Keep the table next to the technical inventory from the [security note](/blog/secure-ai-agents). Hashes of tool definitions and names of identities are the same list viewed from two sides. Governance that floats above the repo will be ignored. Governance that is a markdown file in the repo, reviewed when an agent changes, has a chance. The [production checklist](/blog/ai-agents-in-production) is the engineering half. This calendar is the reason the checklist is not optional paperwork.

## What I will not claim

I will not claim that logging an agent makes a high-risk system compliant. The Commission describes a heavier set of duties for those systems, and those duties start later than December 2026 for the Annex III and Annex I cases it lists. I will not claim a startup can ignore GPAI duties if it is actually the provider of a general-purpose model. The Commission's guideline page is the place to test that question, not a portfolio essay. I will claim that an owner, an identity, a tool list, and a trace are the minimum that makes any later compliance conversation possible. Without them you cannot answer "what did the system do" even to yourself.

When a date in a slide looks cleaner than the Service Desk timeline, I believe the Service Desk. The pages linked below are the ones I re-read before I publish a date. If they move, this essay should move with them. That is also why the updated date sits on the article.

If you sell to teams in the Union, ask them which role they believe you play. Provider, deployer, or both lead to different duties, and the Commission's pages are written in those words. Write down the answer you are operating on, and the date you checked it. A wrong assumption is safer when it is visible. Pair that note with the technical inventory so a lawyer and an engineer are looking at the same agents. The [gateway project](/work/secure-llm-gateway) is often the boundary where "we just call an API" becomes "we operate a system", because prompts, tools, and logs meet there.

## FAQ

### Does the entire AI Act apply in December 2026?

No. Many rules, including GPAI enforcement and Article 50 transparency, apply. The Commission describes later dates for high-risk systems after the AI Omnibus.

### When do high-risk rules start?

The published timeline says 2 December 2027 for Annex III areas and 2 August 2028 for high-risk AI embedded in Annex I products.

### What changed on 2 August 2026 for GPAI?

The Commission's enforcement powers start, including information requests, evaluation access, mitigation orders, and fines. Compliance dialogues continue.

### What should a small team do this month?

Know whether you provide a model or deploy a system, check Article 50 if you emit synthetic content, and keep an inventory of agents, owners, and tools.
