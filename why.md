---
title: Why Fenpod
description: The problems you hit automating Windows VMs yourself, and how Fenpod compares with other tools.
sidebar: false
aside: false
pageClass: wb-wide
prev: false
next: false
---

# Why Fenpod

Starting a Windows VM is easy. Getting **the same working guest every time, unattended**, is not. Fenpod handles the problems below so you never meet them.

<div class="wb-cards">
<div><strong>Getting the ISO</strong><p>Microsoft's download pages change and block scripts.</p></div>
<div><strong>One answer file for every edition</strong><p>Client, Server, evaluation, x64, ARM64.</p></div>
<div><strong>Knowing where setup is</strong><p>Copying, rebooting, or stuck on a prompt?</p></div>
<div><strong>Install-media boot loops</strong><p>Detach too late and setup starts over.</p></div>
<div><strong>Frozen reboots</strong><p>The VM pauses mid-install and waits forever.</p></div>
<div><strong>Laptop sleep</strong><p>Close the lid and the guest's timers go wrong.</p></div>
<div><strong>"Done" is not done</strong><p>Windows keeps servicing after the desktop appears.</p></div>
<div><strong>Windows Update mid-build</strong><p>It competes with installers and reboots at will.</p></div>
<div><strong>Installers that need a desktop</strong><p>They hang when run from a service.</p></div>
<div><strong>Reboots between packages</strong><p>Steps run twice, or get skipped.</p></div>
<div><strong>Rebuilds that take as long as the first build</strong><p>A saved install brings the same VM back in about a minute. <em>Pro</em></p></div>
<div><strong>Visual Studio offline</strong><p>Gigabytes to download on every rebuild. <em>Pro</em></p></div>
<div><strong>Two architectures</strong><p>Apple Silicon needs ARM64; Linux usually x64.</p></div>
</div>

![The Fenpod tray waiting while Windows services itself](/media/tray-windows-busy.webp)

## Compared with other tools

| | Fenpod | QEMU / libvirt by hand | dockur/windows | Parallels, VMware, VirtualBox, UTM | Vagrant + Packer | Hyper-V / Sandbox | Windows 365, Azure Virtual Desktop, Dev Box | CI runners |
|---|---|---|---|---|---|---|---|---|
| Runs on your Mac / Linux machine | ✅ | ✅ | Linux + KVM | ✅ | ✅ | Windows host | Cloud | Cloud |
| Hands-off install to a ready guest | ✅ | Script it | ✅ | Partly | Template it | — | ✅ | ✅ |
| Software declared in a file | ✅ | Script it | — | — | Script it | DSC | Images | YAML |
| Guest control without RDP / WinRM | ✅ | Basic | — | Guest tools | WinRM | PowerShell Direct | Cloud API | — |
| Progress you can see inside Windows | ✅ | — | — | — | — | — | — | — |
| Snapshots from the CLI | ✅ | `virsh` | — | ✅ | ✅ | ✅ | Slow, billed | — |
| Offline rebuilds | Pro | — | — | — | Box cache | — | — | — |
| Data stays on your machine | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | — | — |
| Cost | Free / Pro | Free | Free | Free to ~$150/yr | Free | With Windows | ~$28+/user/mo | Per minute |

**[Detailed comparison →](./comparison.md)** per tool: hosts, CLIs, licences, prices with sources.

Third-party facts checked December 2026. A team that ported a legacy Windows Server application to Linux describes the trade-offs in the [case study](./case-study-legacy-port.md).

## Community and Pro

| | Community | Pro |
|---|---|---|
| Hands-off install, catalog, projects, guest agent, web UI | ✅ | ✅ |
| Guest tray with live progress | Opt-in | ✅ |
| Visual Studio, .NET, Node recipes | — | ✅ |
| Offline host cache | — | ✅ |
| Install diagnostics from the screen | — | ✅ |
| Fail loudly instead of half-built guests | — | ✅ |

[See pricing and start the trial →](./pricing.md)
