---
title: "Join 55AA Security Lab: An AI-Native System Security Lab Consortium"
description: "Research directions, training approach, and common questions at 55AA Security Lab."
date: "2026-12-14"
datetime: "2026-12-14T10:07:40Z"
language: "en"
slug: "join-55aa-security-lab"
tags:
  - "Admissions"
  - "Lab"
draft: false
---

I am Qiang Liu. In January 2027, I will join Great Bay University as an Assistant Professor and establish the 55AA Security Lab. This post is for students considering joining the lab consortium.

## What the lab consortium works on

Research directions:

- **Full-lifecycle system security**: security across a system's whole life, from requirements and design through implementation, deployment, operation, maintenance and retirement.
- **Cybersecurity LLMs, AI agents and benchmarks**: advancing cybersecurity LLMs, studying AI agents that operate on complex systems, and building benchmarks that measure what they can and cannot do.
- **Meta-science**: studying how security knowledge is produced, evaluated and organized, and how to make it more reproducible and useful.

For possible projects, see [student projects](/en/projects/).

## How we organize our work

We see the lab as an organization between universities and companies. The White House Office of Science and Technology Policy report *Science: A New Golden Age* [^1] judges how different institutions should divide the work: university labs suit curiosity-driven research and training people; company labs suit engineering projects with a clear path to return; national labs maintain large capabilities that no single actor can carry. The report also notes that problems needing teams of people, several years of work and no direct commercial return fall into a gap between these institutions. [^2]

In the AI era, we want to build a small, fast consortium in that gap. The lab sets the problems and trains students. The Venture Operations Center (VOC) handles engineering and turning results into products. The Shared Support Center (SSC) handles administration and system operations. We want to close the loop on technology transfer, combining knowing and doing: draw inspiration from practice, become the first to solve a real problem, then try to put it into practice, take the technology to market and let it be tested.

At the 2026 Baidu World Conference, Robin Li argued that future jobs will not disappear but will converge into two kinds: Builders, who create new things, and Sellers, who connect people and build trust. [^3] We want people in the lab to be Builders, to understand the connecting work of Sellers, and to take their results out to be tested.

The collaboration protocol is at [PROTOCOL.md](https://github.com/55aaseclab/constitution/blob/main/PROTOCOL.md).

![Closed loop between the lab, VOC and SSC](/blog/join-55aa-security-lab/en-loop.svg)

## AI-native: people stay above the process

By AI-native we mean human over the agentic process, that is, people working through AI agents. Looking at workflow, interaction, and the software and hardware stack, people have long worked by hand, and the existing designs of organizations, interfaces and systems have fallen behind the times.

In practice, people make three shifts:

- **Workflow: from people doing the work to people in the loop.** Work used to be done by people from start to finish. Now people hand large-scale search, repetitive implementation, batch verification and first drafts to agents, and keep framing questions, judging what is worth doing, making trade-offs, and signing off at every key step.
- **Interaction: from direct operation to operating through agents.** People used to click through software and handle data directly. Now people have agents interact with software, data and the outside world on their behalf, and check the process and results through interfaces (UI/UX) and decide whether to approve.
- **Software and hardware stack: from designed for people to readable, usable and reviewable by agents.** People will phase out software and hardware with unclear interfaces, systems that can only be operated by clicking, and systems whose state cannot be read. Their research and engineering will aim at systems that agents can read, use and be reviewed on.

We use three things to implement human over the agentic process.

**Workflow: a GitHub main repository and sub-repositories, driven by the constitution, PRDs and the collaboration protocol.** People write the constitution and the PRD, setting the rules, goals and acceptance criteria. Agents work from them: they record goals, delivery order and releases in the main repository according to the PRD, implement the concrete work in sub-repositories, and submit each change as a pull request. People appoint a reviewer, who checks the change against the PRD's acceptance items and decides whether to merge. Cross-department work follows the same process: a person, or an agent acting for one, files a ticket stating the matter, the deliverables and the expected time; the receiving side accepts it, writes back the results and evidence when done, and the person who filed the ticket accepts them. Business support goes to SSC; external promotion goes to VOC. This protocol can have different implementations: the BitOS ticket is one, and WeCom or other systems can carry the same process.

**Interaction: agents operate, and people follow the process and judge on boards.** Agents carry out the concrete operations. People check progress and results on the board and decide whether to approve.

**Software and hardware stack: BitOS boards and apps.** Agents connect to BitOS and use task cards, tickets and various apps to do the work. People use BitOS as a workbench to assign tasks, review results and make decisions. BitOS's boards, tickets and other features are still being improved. Official site: [BitOS](https://team.bitlogue.cn/). The instance the lab runs itself: [lab BitOS](https://wanghai.jianxiaoyitech.com/). [^4]

## Questions you may have

**Should I do a PhD?**
Three things to weigh. First, interest: curiosity and imagination matter, and it is a very good state when your interest becomes your work. Second, freedom: you plan your own time and direction, so ask whether you enjoy that freedom and can carry the uncertainty that comes with it. Third, growth: a PhD is not smooth sailing. The question is whether you can get through difficulties, solve problems, find what you want and work hard for it.

**Will my advisor get involved?**
Yes, and there are rules. The advisor holds a group meeting every week to discuss projects and management. There is also a training session of at least one hour each week, and one-to-one feedback at the start of each term. The start, review and acceptance of every work item are recorded. Before leaving the group, a student completes a knowledge handover and archives their documents. For details, see [55AA lab member process management](/en/blog/55aa-member-process-management/).

**What resources does the lab have?**
The lab already runs on shared collaboration tools (GitHub, BitOS and Paseo workspaces) and an agent environment. Computing and equipment, lab funding, and support for internships and academic conferences are still being set up. For the subsidy and short-visit plans at Great Bay University, see [the Great Bay University introduction](/en/blog/great-bay-university/). These also depend on university rules and funding.

**Can I graduate on time? What if I need an extension?**
Minimum graduation requirements, program length and thesis defence rules follow the university, and for now the program is a joint-training arrangement. A PhD is full of uncertainty. The main principle is to build a competitive profile. Different destinations, such as academia, state-owned enterprises or public institutions, private companies, and founding a startup, each come with different graduation needs.

**Will AI replace me? Is it still worth learning?**
Crisis and opportunity always come together. Keep a positive attitude and be the one who shapes the future. The lab consortium looks for the newest and most practical problems. We, as an AI-native organization, hope to free everyone's productivity and to help build a safer world. That world has not arrived yet, so we still have work to do.

## How to get in touch

If you are interested, contact me through the [contact form](https://docs.google.com/forms/d/e/1FAIpQLScy2h5vwjSw6sRBQks8m0xfBdFsZQAOtp-Z3zD2cQJ58l_pRg/viewform?usp=dialog). Think through your own questions first; it makes the conversation easier.

[^1]: White House Office of Science and Technology Policy, *Science: A New Golden Age*, submitted to the President on July 21, 2026. This summary relies on the reading below.
[^2]: Zhiyuan Community (BAAI), "Reading of the White House Report *Science: A New Golden Age*" (白宫《科学：新的黄金时代》报告解读), <https://hub.baai.ac.cn/view/56694>. Accessed December 14, 2026.
[^3]: Phoenix News (凤凰网), "Robin Li: At Baidu World, on AI and Jobs, Future Roles Converge into Builder and Seller" (李彦宏：百度世界大会谈 AI 就业，未来岗位收敛为 Builder 和 Seller 两类), November 12, 2026. <https://original.ifeng.com/c/8xzJSaY1ptX>. Accessed December 14, 2026. The terms are the reporter's paraphrase, not Robin Li's exact words.
[^4]: BitOS official website, <https://team.bitlogue.cn/>. Accessed December 15, 2026.

<!--
Translation of the Chinese post (join-55aa-security-lab.md). Keep the two in sync.
Open items are listed in the Chinese file's comment.
-->
