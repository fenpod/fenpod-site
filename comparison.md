---
title: Detailed comparison
description: Fenpod compared with QEMU/libvirt by hand, dockur/windows, quickemu, Parallels, VMware, VirtualBox, UTM, Vagrant + Packer, Hyper-V, Windows Sandbox, Windows 365, Dev Box, Azure Virtual Desktop and CI runners.
sidebar: false
aside: false
pageClass: wb-wide
prev: false
next: false
---

# Comparison

How Fenpod compares with every common way to get a **Windows environment for development and testing when your workstation runs macOS or Linux**: desktop hypervisors, rolling your own with QEMU or containers, infrastructure-as-code, Microsoft's own options, cloud desktops and CI runners.

Fenpod is **not** a hypervisor. It is the workflow on top of QEMU: finding the ISO, unattended install, declarative software state, a guest agent with its own tray and web UI, host checks, and disposable rebuilds.

> Third-party facts (licences, prices, features) were checked in **December 2026** against vendor pages where possible; prices change, so follow the links before deciding. Tell us if something is out of date.

---

## At a glance

| | Fenpod | Roll your own: QEMU / libvirt | Roll your own: Docker (dockur/windows) | quickemu | Desktop hypervisor (Parallels, VMware, VirtualBox, UTM) | Vagrant + Packer | Hyper-V / Windows Sandbox | Cloud PC (Windows 365, Dev Box, AVD, WorkSpaces) | CI runner (GitHub Actions) |
|---|---|---|---|---|---|---|---|---|---|
| **Runs on a macOS / Linux workstation** | Yes | Yes (Linux best) | Linux with KVM | Yes | Yes (Parallels/UTM macOS only) | Yes | No — Windows host | Remote | Remote |
| **Gets the Windows ISO for you** | Yes | No | Yes | Yes | Parallels/Fusion: Win 11 ARM | Your template | — | Image provided | Image provided |
| **Unattended install to a desktop** | Yes | Write your own | Yes | Yes | Partial | Your template | — | Yes | Yes |
| **Declarative software state** | Signed catalog, `plan`/`apply` | Your scripts | Env vars only | No | No | Provisioners you write | DSC separately | Images / Intune | Workflow YAML |
| **Guest control without RDP/WinRM** | Agent (named scripts, JSON) | qemu-guest-agent (basic) | No (RDP/shared folder) | No | Guest tools exec | WinRM | PowerShell Direct | Cloud Run Command | Job steps |
| **See progress inside the guest** | Tray + agent web UI | No | No | No | No | No | No | No | Logs only |
| **Snapshots from the CLI** | Project scripts (QMP) | `virsh` | No | qemu-img | `prlctl` / `vmrun` / `VBoxManage` | `vagrant snapshot` | `Checkpoint-VM` | Disk snapshots (slow, billed) | No (ephemeral) |
| **Offline rebuilds (package cache)** | Pro | DIY | No | No | No | Box cache | No | No | Runner cache |
| **Host checks after deploy** | `project verify` | DIY | No | No | No | No | No | No | Job steps |
| **Data stays on your machine** | Yes | Yes | Yes | Yes | Yes | Yes | Yes | No | No |
| **Cost** | Community free; Pro per developer ([Pricing](./pricing.md)) | Free | Free | Free | Free to ~USD 150/yr | Free (BSL) | Included in Windows | ~USD 28+/user/month | ~USD 0.01/min |

---

## Rolling your own

### QEMU / libvirt / virt-manager / GNOME Boxes

The hypervisor Fenpod itself uses, free (GPL). You can do everything by hand: download the ISO, add virtio drivers and TPM, write `autounattend.xml`, script `virsh` snapshots, set up forwards, and install `qemu-guest-agent` for basic exec.

| Task | Roll your own | Fenpod |
|---|---|---|
| Find the right ISO for your CPU | Manual (Microsoft site, bot protection) | `fenpod image recommend`, automatic download with browser fallback |
| Unattended install, drivers, TPM/UEFI | Write and debug `autounattend.xml`, OVMF/swtpm args | Built in, tested on x64 and ARM64 |
| Install your software | Scripts over RDP/WinRM/guest agent | Signed catalog + `state/target.yaml`, winget/msi/exe/`guest_script` |
| Know when the guest is ready | Poll and guess | Agent `/v1/ready`, tray and web UI with live progress |
| Rebuild from zero | Re-run your scripts | `fenpod project up --from-scratch` |
| Share with a teammate | Your wiki | Commit the project folder |

**Choose it when:** you want full manual control and enjoy maintaining the glue.

### Docker: dockur/windows

A popular open-source image (MIT) that runs Windows inside a container through QEMU/KVM, with automatic ISO download, unattended install and a browser viewer ([github.com/dockur/windows](https://github.com/dockur/windows)). Great for "a Windows desktop in one `docker run`" on Linux.

**Limits:** needs `/dev/kvm` (Linux host); no guest automation channel beyond RDP and a shared folder; no declarative software state, snapshots or host checks. Desktop-app tools built on it (WinApps, winboat) focus on running Windows apps on the Linux desktop, not on test environments.

### quickemu / quickget

Free (MIT) shell wrapper over QEMU: `quickget windows 11` downloads and installs Windows unattended. It stops at a booted VM: no agent, no software state, no checks.

### Desktop hypervisor + a hand-maintained VM

| | Parallels Desktop | VMware Workstation / Fusion | VirtualBox | UTM |
|---|---|---|---|---|
| Hosts | macOS (Apple Silicon, Intel) | Workstation: Windows, Linux; Fusion: macOS | Windows, Linux, macOS (Apple Silicon since 7.1) | macOS |
| Windows guests | Win 11 ARM on Apple Silicon; downloads it for you | Win 11 x64; Win 11 ARM on Apple Silicon | Win 11 ARM guests on ARM hosts since 7.2 (Aug 2025) | Win 11 ARM; x64 emulated (slow) |
| CLI | `prlctl` (Pro/Business) | `vmrun`, `vmrest` REST API | `VBoxManage` (incl. `unattended install`) | `utmctl` |
| Licence / price | Subscription; Standard ~USD 100/yr, Pro ~USD 120/yr, Business ~USD 150/user/yr ([vendor](https://www.parallels.com/products/desktop/buy/)) | **Free for all use since Nov 2024** ([Broadcom](https://knowledge.broadcom.com/external/article/368667)); download needs a Broadcom account | GPLv3; Extension Pack under PUEL (commercial use restricted) | Free (App Store version paid) |

All four are good at **a Windows desktop you keep**. None gives you declarative state, a guest agent with progress UI, or host checks — the VM becomes a "pet" that is slow to rebuild and different on every laptop.

---

## Infrastructure as code

### Vagrant + Packer

Mature and multi-OS; both are under the Business Source Licence since 2023 and IBM completed its HashiCorp acquisition in February 2025 ([IBM](https://newsroom.ibm.com/2025-02-27-ibm-completes-acquisition-of-hashicorp,-creates-comprehensive,-end-to-end-hybrid-cloud-platform)). For Windows you write and maintain the Packer template (unattend, sysprep, WinRM) and provision over **WinRM**; community Windows boxes come and go.

**Choose it when:** you already standardise on Vagrantfiles across many operating systems. Fenpod ships the Windows path and keeps WinRM closed.

### Provisioning tools (Ansible, DSC, winget, Chocolatey, Boxstarter)

They install software into a Windows machine that already exists. Fenpod owns the VM lifecycle (create, provision, verify, destroy) and uses winget and scripts inside it — use them together.

---

## Microsoft's own options

| Option | What it is | Why it often doesn't fit a macOS/Linux team |
|---|---|---|
| **Hyper-V** | Microsoft's hypervisor, free with Windows Pro/Server | Needs a Windows host |
| **Windows Sandbox** | Disposable desktop inside Windows | Windows host; resets on close |
| **Windows containers** | Server Core/Nano containers | Windows host; no desktop or COM GUI components |
| **Free developer VMs** | Ready-made Win 11 dev VMs | Withdrawn by Microsoft in Oct 2024 and not back ([source](https://developer.microsoft.com/downloads/virtual-machines)) |
| **Evaluation media** | Win 11 Enterprise (90 days), Windows Server 2025 (180 days) | Fine with Fenpod: guests are disposable, rebuild after expiry |

---

## Cloud desktops and CI

| Option | Price (list, Dec 2026) | Strengths | Limits for this use |
|---|---|---|---|
| **Windows 365** | From USD 28/user/month (2 vCPU / 4 GB) ([Microsoft](https://www.microsoft.com/en-us/windows-365/all-pricing)) | IT-managed, any device | Data leaves the machine; no disposable rebuilds; latency |
| **Microsoft Dev Box** | Per-hour compute plus Windows Enterprise, Intune and Entra ID licences | Developer images, Azure policy | Azure tenant and admin setup; data leaves the machine |
| **Azure Virtual Desktop / DevTest Labs / AWS WorkSpaces / EC2** | Pay per hour + storage | Scale, shared pools | Governance approvals, cost of always-on, slow snapshot restores |
| **GitHub Actions Windows runners** | About USD 0.010/min for 2 cores, x64 or ARM64 ([GitHub](https://docs.github.com/en/billing/reference/actions-runner-pricing)) | Already in your pipeline | Ephemeral, no GUI, no snapshots, data leaves the machine |

Use them for scale and headless CI; use Fenpod for fast, local, private iteration — and run the same project commands in CI if you want.

---

## Community vs Pro vs the rest

| Need | Roll your own | Community | Pro |
|---|---|---|---|
| Disposable Windows guest on macOS/Linux | Days of scripting | Yes | Yes |
| ISO + unattended install + agent | DIY | Yes | Yes |
| Signed catalog + declarative state | No | Yes | Yes |
| Agent web UI with live progress | No | Yes | Yes |
| Guest tray on by default | No | Opt-in | Yes |
| Host package cache, offline rebuilds | DIY | — | Yes |
| VS / Node / .NET toolchain recipes | DIY | — | Yes |
| Fail-closed provisioning, install diagnostics | No | Warn-oriented | Yes |
| Price | Your time | Free | [Pricing](./pricing.md) |

A real-world account of these trade-offs: [case study — porting a legacy Windows application to Linux](./case-study-legacy-port.md).

---

## Decision guide

```mermaid
flowchart TD
  q1{Develop on macOS or Linux?}
  q2{Need local GUI or sensitive data on-machine?}
  q3{Need repeatable CLI / catalog / team overlays?}
  q4{Only headless CI at scale?}

  q1 -->|No| other[Physical PC / cloud / IT desktop]
  q1 -->|Yes| q2
  q2 -->|No| q4
  q2 -->|Yes| q3
  q3 -->|Yes| fenpod[Fenpod]
  q3 -->|No| manual[QEMU / UTM manual]
  q4 -->|Yes| ci[CI Windows runner]
  q4 -->|No| fenpod
```

---

