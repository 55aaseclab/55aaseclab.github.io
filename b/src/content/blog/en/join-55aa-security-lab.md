---
title: "Join 55AA Security Lab: An AI-Native Lab for System Security"
description: "The research directions of 55AA Security Lab, how we organize training around student process management, and the questions students ask most: job prospects, advisor involvement, lab resources, and graduation."
date: "2026-12-14"
datetime: "2026-12-14T10:07:40Z"
language: "en"
slug: "join-55aa-security-lab"
tags:
  - "Admissions"
  - "Lab"
draft: true
---

I am Qiang Liu. In January 2027, I will join Great Bay University as an Assistant Professor and establish the 55AA Security Lab. This post is for students who are considering joining the lab. It covers what we work on, how we organize the work, and how we train people, and then it answers the questions you are most likely to have. Where something is settled, I say so. Where it is not yet settled, I mark it 【to be confirmed】 rather than promise what the university or the funding will provide.

## What the lab works on

Research directions:

- **Full-lifecycle system security**: security across the lifecycle of a system, from requirements and design through implementation, deployment, operation, and retirement.
- **Cybersecurity LLMs, AI agents, and benchmarks**: advancing cybersecurity large language models, studying AI agents that operate on complex systems, and building benchmarks that measure their capabilities and limits.
- **Meta-science**: studying how security knowledge is produced, evaluated, and organized, and how to make it more reproducible and useful.

One of the underlying methods is the OME framework: observe, model, and enforce the trustworthiness of a system at runtime. So far it is applied mainly to low-level system software such as the Linux kernel and hypervisors.

Possible project directions, based on past work (not a commitment):

- Dynamic analysis of the Linux kernel and hypervisors
- Application security in web browsers and programming languages
- Hardening network protocols, for example BGP fuzzing
- Building and checking the security of agentic workflows

Some recent recognition: HyperPill won the best paper award at USENIX Security'24, Tango won the best paper award at ACM RAID'24, and Grape won the best paper award at USENIX WOOT'26.

## How we organize the work

Every piece of work in the lab is a traceable delivery. It has a GitHub Issue that states the goal and acceptance items, a matching card in BitOS, progress written back at each milestone, and code merged through a reviewed pull request. The three departments follow the division of roles in the 55AA charter: Research handles student training and projects and papers; VOC handles engineering and turning results into products; SSC handles reimbursement, contracts, assets, and system operations.

![How the three departments relate to the collaboration protocol](/blog/join-55aa-security-lab/en-org.svg)

The collaboration protocol is the shared rulebook for all of this, and students use it throughout their training.

## Student process management: five milestones

Every project moves through the same five milestones:

1. **Propose**: state the goal and acceptance items, and open an Issue and a card.
2. **Agree on roles**: name the executor, the reviewer, and the milestones for each stage.
3. **Execute and verify**: before starting, check that the Issue and card are recorded and the roles are clear; write progress back to the card at each milestone.
4. **Submit**: open a pull request linked to the Issue, and have the named reviewer review it.
5. **Accept and close**: the acceptor checks progress and evidence; once accepted, the Issue is closed and the workspace is archived.

![The five milestones of a student project](/blog/join-55aa-security-lab/en-process.svg)

For students, this has three practical uses: progress is visible to advisors and collaborators; the chain of evidence needed for a thesis builds up as the work goes; and when the scope changes, it must go back to the person who proposed the work, so the project does not drift without anyone noticing.

## AI-native: what the AI does and what people do

By AI-native, I mean that AI agents carry part of the execution and review, while people make the judgments and the acceptance decisions:

- Agents implement and verify work in separate workspaces and report the results; a review agent checks the rules and the evidence.
- The proposer sets the scope, and the acceptor checks the result. An agent's own report is never the basis for acceptance.
- AI-native does not mean you skip learning. Students need to read code and judge whether a result can be trusted. That is one of the basic skills we value most.

## Questions students ask

**Will I be able to find a job three years from now?**
I cannot promise a specific outcome. What I can say is that the skills in system security, fuzzing, kernel and virtualization work, and agent security are, in our view, transferable in both academia and industry. Our outputs, including code, papers, and pull request and review records, can be checked from outside. How we track and publish graduate destinations is 【to be confirmed】. If historical data exists, I will state how it was counted.

**Will my advisor actually be involved?**
Every delivery records its milestones in the Issue and the card: the start, the candidate commits, the review results, and the acceptance. A named reviewer reviews each pull request, and I take part in agreeing the roles and in acceptance. How often we meet for regular discussions is 【to be confirmed】.

**Does the lab have resources?**
The lab already runs on shared tools: GitHub, BitOS, and Paseo workspaces, along with an agent environment. Computing and equipment, lab funding, and the support available for internships and academic conferences are 【to be confirmed】. For the university's subsidy and short-visit plans, see the [Great Bay University introduction](/en/blog/great-bay-university/). These depend on the university's rules and available funding.

**Will I graduate on time? What if I need an extension?**
Degree requirements, the length of the program, and thesis defense rules follow the university's rules 【to be confirmed】. In the lab, we agree on the thesis route and the milestones early. If progress falls behind, we mark the blocker on the card and adjust the scope together, rather than letting the problem surface only at the end.

**How will authorship be decided?**
Authorship follows actual contribution, and the agreed roles are written in the Issue at the start. The exact rules, consistent with university policy, are 【to be confirmed】.

**Can I apply without a security background?**
Students with solid programming and computer systems foundations are welcome. The exact background requirements and entry materials are 【to be confirmed】.

**Will I end up doing administrative chores?**
Students' time goes mainly to research and engineering deliveries. Reimbursement, contracts, and asset management are handled by SSC. Any change to a task's scope is recorded in the Issue and confirmed by the proposer.

**Will AI replace me? Is learning still worth it?**
Agents carry out part of the execution, but defining the problem, judging the results, and accepting the work still depend on people. Someone who can read code and judge whether a result can be trusted will keep being useful in this lab.

**How intense is the work?**
We measure progress by milestones and deliveries, not by online hours. The actual rhythm and holiday arrangements are 【to be confirmed】.

**What if my direction changes, or I want to leave?**
Directions can change, but scope changes must be recorded in the Issue and confirmed by the proposer. The procedure for leaving, and its effect on a degree, are 【to be confirmed】.

## What is not yet settled

I do not have final answers on the following points yet. I will add them before admissions open:

- Number of places, application materials, and deadlines
- How graduate destinations are counted and published
- Specific amounts for computing, equipment, and funding
- How often group meetings and one-to-one discussions take place
- Program length, defense requirements, and authorship rules (set by the university)
- Working hours, holidays, and the procedure for leaving

## How to get in touch

If you are interested, you can reach me through the [contact form](https://docs.google.com/forms/d/e/1FAIpQLScy2h5vwjSw6sRBQks8m0xfBdFsZQAOtp-Z3zD2cQJ58l_pRg/viewform?usp=dialog). It helps to think through your own questions first, so we can get to the point quickly.
