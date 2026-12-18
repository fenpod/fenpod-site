---
title: Pricing
description: Fenpod Community is free. Pro has a free trial with no signup.
sidebar: false
aside: false
pageClass: wb-wide
prev: false
next: false
---

<script setup>
import { useData } from 'vitepress'
const offer = useData().theme.value.offer
</script>

# Pricing

<ProOffer />

## Start the trial

| 1 | 2 | 3 | 4 |
|---|---|---|---|
| Install the Pro binary (free; works as Community without a licence) | `fenpod license trial` — {{ offer.trialDays }} days, no signup, no card | `fenpod license buy` — card checkout | `fenpod license activate <key>` — the key arrives by e-mail |

<TrialCmd v-if="offer.proInstallScriptUrl" />

<DemoVideo name="05-trial" />

When a trial or subscription ends, the same binary falls back to Community: projects, catalogs and VMs keep working.

## Questions

- **Per machine or per developer?** Per developer, on the machines that developer uses.
- **Cancel?** Pro stays on until the end of the paid period.
- **Windows licences?** Not included; evaluation media work well with disposable guests. See [Licenses](./licenses.md).
- **Invoices and VAT?** Handled by the checkout's merchant of record.

Happy with it? [Tell a colleague →](./share.md)
