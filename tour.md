---
title: Tour
description: Real recordings of Fenpod — the CLI, a hands-off Windows install, our guest tray and the agent web UI.
sidebar: false
aside: false
pageClass: wb-wide
prev: false
next: false
---

# Tour

Recorded on a Linux workstation with a real Windows 11 guest. Nothing is mocked; long waits are sped up.

## Windows installs itself

`fenpod project up --from-scratch` — ISO, unattended setup, guest agent. About 9 minutes on a Linux workstation with KVM, no clicks. With a 12-package developer bundle the whole build takes about 17 minutes; with Pro, rebuilding the same VM later starts from a saved install and takes about one minute. (Figures AI-measured on one Linux x64 computer; to be checked by people.)

<DemoVideo name="10-windows-install" />

## Our own guest tools

We built our own agent, tray and web UI for the guest. The tray shows every step live, even when Windows itself is busy.

<DemoVideo name="11-guest-apply-tray" />

<div class="wb-pair">

![Waiting while Windows services itself](/media/tray-windows-busy.webp)

![Installing from the catalog](/media/tray-installing.webp)

![Deploy complete](/media/tray-complete.webp)

</div>

## Agent web UI

Every job, log and installed package, inside the guest or from the host (`fenpod guest-agent ui-bridge`).

<div class="wb-pair">

![Dashboard](/media/webui-dashboard.webp)

![Catalog results](/media/webui-catalog.webp)

![Job detail](/media/webui-job-detail.webp)

![Logs](/media/webui-logs.webp)

</div>

## The CLI

<div class="wb-pair">
<div>

**Every command, grouped** — `fenpod help`

<DemoVideo name="01-help" />
</div>
<div>

**Check the host, find software** — `doctor`, `search`

<DemoVideo name="02-getting-started" />
</div>
<div>

**A project is a folder you commit** — `fenpod quickstart` writes `fenpod.toml` + state

<DemoVideo name="03-project" />
</div>
<div>

**Talk to the guest, no RDP** — `list-vms`, `vm-status`

<DemoVideo name="04-vm-guest" />
</div>
<div>

**Try Pro in one command** — `fenpod license trial`

<DemoVideo name="05-trial" />
</div>
<div>

**Pro: know why setup is stuck** — `install-phase`, `diagnose`

<DemoVideo name="06-pro" />
</div>
</div>

All commands: [CLI reference](./cli-reference.md) · Next: [Why Fenpod](./why.md)
