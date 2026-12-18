---
title: "Case study: porting a legacy Windows application to Linux"
description: How a team used Fenpod to replicate a Windows Server application locally and prove its Linux rewrite behaves the same.
sidebar: false
aside: false
pageClass: wb-wide
prev: false
next: false
---

# Case study: a legacy Windows app, ported to Linux

A team had to move a business-critical **billing application** off **Windows Server, IIS, SQL Server and Windows services** to a Linux, container-native stack, without users noticing any change. Fenpod gave them the "before" side of every comparison: **a local, disposable, faithful copy of the staging server**.

<div class="wb-cards">
<div><strong>8 business scenarios</strong><p>compared side by side, legacy vs. Linux, in one command.</p></div>
<div><strong>~300 screenshots</strong><p>of the legacy UI recorded as reference.</p></div>
<div><strong>108 / 108 tables</strong><p>and 755 / 755 foreign keys migrated in the production rehearsal.</p></div>
<div><strong>2–7× faster</strong><p>reads on the new stack, same answers.</p></div>
</div>

<small>Figures measured by an AI coding agent during the project; to be confirmed by people.</small>

## The challenge

| Constraint | Why it mattered |
|---|---|
| Windows Server, IIS + WAF, SQL Server with Agent, Windows services, a COM print component | None of it runs on Linux; without a running copy there is nothing to compare against |
| A shared staging server | It couldn't be reset, frozen in time, or flooded with tests |
| Many external integrations | A test copy must never reach the real services |
| A team on Linux and macOS | Nobody wanted a Windows PC under the desk |

## What they did with Fenpod

| | Use | Result |
|---|---|---|
| 1 | **The staging server as a project**: Server 2022 evaluation, SQL Server 2019 Developer, IIS, services, config imported unchanged | One command rebuilds the server |
| 2 | **Snapshots** before every capture | Identical results on every run; destructive tests are safe |
| 3 | **No outbound traffic**, recording stubs on the host | Workers ran at full speed with no risk of real invoices or e-mails |
| 4 | **Pinned guest clock** | "Day 1 … day 8" of reminders replayed on demand |
| 5 | **Guest control through the Fenpod agent only** — no RDP, no WinRM | SQL, IIS, services and clock driven from test suites |
| 6 | **A development sign-in provider** inside the guest | Browser tests sign in like real users |
| 7 | **Reference recordings** of the legacy system: API, screens, workers, reports | Version-controlled expectations for the rewrite |
| 8 | **Side-by-side runs**: restore, run both systems, compare, stop | 45 minutes, unattended; bugs found in the legacy system too |
| 9 | **Production rehearsal** on an encrypted local volume | ~197,000 files verified; the data never left the workstation |

## Lessons

- **Match the edition, not just the product**: evaluation and Developer editions behave like production at no licence cost.
- **Never rewrite config**: adapt the network around it.
- **Block outbound traffic by default.**
- **Restore before every run**, and record the snapshot with every result.
- **Keep the replica after go-live**: it answers "what did the old system do?"

How Fenpod compares with doing this in Hyper-V, VirtualBox, Vagrant or the cloud: [detailed comparison](./comparison.md).

[Watch the tour](./tour.md) · [Try Pro](./pricing.md)
