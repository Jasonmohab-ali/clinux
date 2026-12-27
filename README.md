# Clinux

Clinux is a local, open-source Linux process dashboard. It shows live CPU, RAM, swap, storage and per-user process data, then lets you close selected, recognised desktop apps after an explicit review.

Clinux is inspired by [GCleaner Python](https://github.com/gcleaner/gcleaner-python), which describes itself as a fast Ubuntu/Fedora system cleaner written with Python, GTK and GLib/GIO. Clinux keeps that review-first cleaner idea, then extends it with a local web dashboard, process identity revalidation, protected sessions, CatchMe context and a no-sudo-by-default safety model. GCleaner Python is a separate GPL-3.0 project; Clinux does not copy its source code.

It is designed for everyday Linux users who want a calmer way to reclaim attention and memory without a cleaner that deletes files behind their back.

## Features

- Live CPU, memory, swap, storage and uptime metrics from `/proc`.
- Searchable process list with RAM and CPU estimates.
- Multi-select close flow with a review dialog and a 60-second, single-use plan.
- SIGTERM only: no forced kill and no shell commands from the web API.
- Browser, Codex/agent sessions, password managers, recording software, system services and unknown processes stay protected.
- No file deletion, cache deletion, sudo, cloud account or external connection.
- Loopback-only web server with Origin and session-token checks for mutations.
- Responsive English interface with keyboard support and reduced-motion handling.
- Optional CatchMe integration exports a bounded, read-only expensive-process snapshot to `~/.catchme/integrations/clinux-processes.json`.

## Requirements

- Linux with `/proc` and Python 3.9 or newer.
- Linux 5.3+ with pidfd support is required for closing processes. If pidfd is unavailable, Clinux fails closed and does not close anything.
- A modern browser. No npm, pip or runtime dependency is needed.

## Install

```bash
tar -xzf clinux-linux.tar.gz
cd clinux-linux
bash install.sh
```

The installer copies Clinux to `~/.local/share/clinux-optimizer`, registers a per-user systemd service and adds **Clinux — Linux optimizer** to the application menu. It does not require sudo. Open <http://127.0.0.1:8765> or launch it from the application menu.

To run without installing:

```bash
python3 server.py
```

To install on another Linux computer, copy this repository or release archive there and run `bash install.sh`. Each computer has its own local dashboard; there is no central control.

### CatchMe integration

When CatchMe is installed locally, the installer enables a per-user timer that refreshes a small snapshot every 15 seconds. A CatchMe adapter or local agent can read that file as context to answer which process groups are resource-heavy. It contains only app labels, CPU/RAM estimates, counts, protection status and a timestamp. It never contains screen images, window titles, URLs, command lines, paths or file contents. The export has no actions; CatchMe cannot close processes through it. If CatchMe is not installed, the timer stays disabled.

## Closing apps safely

1. Select recognised apps in **Apps & processes**.
2. Choose **Review & close selection**.
3. Save your work and read the list in the confirmation dialog.
4. Confirm. Clinux re-checks the process identity and sends SIGTERM only to processes owned by your user.

An app may not show a save prompt. Self-restarting services can return. RSS may count shared memory more than once, and closing an app does not guarantee a speed improvement. Clinux reports what happened; it does not invent an optimisation score.

Only explicit names in `APPS` are closable. If your distribution uses a different executable name, the process stays protected until that name is reviewed and added.

## Development

```bash
python3 -m unittest discover -s tests -v
node --check web/app.js
bash -n install.sh
```

The optional browser QA script uses Playwright and axe-core when those tools are installed:

```bash
PLAYWRIGHT_PATH=/path/to/playwright \
AXE_PATH=/path/to/axe.min.js \
node tests/browser.cjs
```

The test suite starts only a disposable copy of `sleep` named `vlc`; it never closes an existing user app.

## Security model

Clinux is a local desktop utility, not a sandbox. Code running as your Linux user can already inspect or signal your processes. The loopback server protects against ordinary cross-site requests and refuses cross-origin mutation requests, but it cannot protect against malware running as your user.

The process plan records PID, executable, UID and start time, then revalidates them before signalling. Plans expire after 60 seconds and can only be used once. No passwords, vault data, browser databases or file contents are read.

Please report security issues privately through GitHub Security Advisories rather than opening a public issue with exploit details.

## License

Clinux is released under the MIT License. See [LICENSE](LICENSE).

## Made by

[Jason Mohab-Ali](https://jasonmohabali.nl) · [AI Buildprint](https://aibuildprint.nl/gratis)

<a href="https://jasonmohabali.nl"><img src="https://raw.githubusercontent.com/Jasonmohab-ali/prestige-player/607fd13d7d69bc4576694534371384b7b82c5b64/docs/images/buttons/website.gif" height="44" alt="Website of Jason Mohab-Ali"></a>
<a href="https://www.youtube.com/@jasonmohabali"><img src="https://raw.githubusercontent.com/Jasonmohab-ali/prestige-player/607fd13d7d69bc4576694534371384b7b82c5b64/docs/images/buttons/youtube.gif" height="44" alt="YouTube"></a>
<a href="https://www.instagram.com/jasonmohabali/"><img src="https://raw.githubusercontent.com/Jasonmohab-ali/prestige-player/607fd13d7d69bc4576694534371384b7b82c5b64/docs/images/buttons/instagram.gif" height="44" alt="Instagram"></a>
<a href="https://www.linkedin.com/in/jasonmohab-ali/"><img src="https://raw.githubusercontent.com/Jasonmohab-ali/prestige-player/607fd13d7d69bc4576694534371384b7b82c5b64/docs/images/buttons/linkedin.gif" height="44" alt="LinkedIn"></a>
<a href="https://www.tiktok.com/@jason.mohabali"><img src="https://raw.githubusercontent.com/Jasonmohab-ali/prestige-player/607fd13d7d69bc4576694534371384b7b82c5b64/docs/images/buttons/tiktok.gif" height="44" alt="TikTok"></a>
<a href="https://www.threads.com/@jasonmohabali"><img src="https://raw.githubusercontent.com/Jasonmohab-ali/prestige-player/607fd13d7d69bc4576694534371384b7b82c5b64/docs/images/buttons/threads.gif" height="44" alt="Threads"></a>
<a href="https://aibuildprint.nl"><img src="https://raw.githubusercontent.com/Jasonmohab-ali/prestige-player/607fd13d7d69bc4576694534371384b7b82c5b64/docs/images/buttons/ai-buildprint.gif" height="44" alt="AI Buildprint"></a>
<a href="https://github.com/Jasonmohab-ali/clinux"><img src="https://raw.githubusercontent.com/Jasonmohab-ali/prestige-player/607fd13d7d69bc4576694534371384b7b82c5b64/docs/images/buttons/star.gif" height="44" alt="Star this project on GitHub"></a>

[Prestige Player · MIT](https://github.com/Jasonmohab-ali/prestige-player/blob/607fd13d7d69bc4576694534371384b7b82c5b64/LICENSE)

<!-- jason-projects:start -->

## More projects by Jason Mohab-Ali

| [AI Buildprint](https://aibuildprint.nl) | [Prestige Player](https://github.com/Jasonmohab-ali/prestige-player) |
| :---: | :---: |
| <a href="https://aibuildprint.nl"><picture><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/ai-buildprint.png"><img src="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/ai-buildprint.gif" alt="Follow a quote request from input through review to the result." width="420"></picture></a> | <a href="https://github.com/Jasonmohab-ali/prestige-player"><picture><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/prestige-player.png"><img src="https://raw.githubusercontent.com/Jasonmohab-ali/prestige-player/1c5632268c1dbc83f652e33fc093d13f0b641ff3/docs/images/demo.gif" alt="Search captions, pick a chapter and switch player styles." width="420"></picture></a> |

| [AI Buildprint Studio](https://studio.aibuildprint.nl) | [AI Buildprint Agent](https://agent.aibuildprint.nl) |
| :---: | :---: |
| <a href="https://studio.aibuildprint.nl"><picture><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/studio.png"><img src="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/studio.gif" alt="Choose a quote builder and browse the sample apps in Studio." width="420"></picture></a> | <a href="https://agent.aibuildprint.nl"><picture><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/agent.png"><img src="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/agent.gif" alt="Switch between an email draft, an appointment and a quote." width="420"></picture></a> |

| [AI Buildprint MCP’s](https://aibuildprint.nl/gratis/mcp) | [Jason Mohab-Ali](https://jasonmohabali.nl) |
| :---: | :---: |
| <a href="https://aibuildprint.nl/gratis/mcp"><picture><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/mcp.png"><img src="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/mcp.gif" alt="Browse the MCP server introduction and the Notion link." width="420"></picture></a> | <a href="https://jasonmohabali.nl"><picture><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/jason.png"><img src="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/jason.gif" alt="Explore the Software and Cases menus on Jason’s website." width="420"></picture></a> |

| [Servicedesk](https://jasonmohabali.dev) | [SEOs.studio](https://seos.studio) |
| :---: | :---: |
| <a href="https://jasonmohabali.dev"><picture><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/servicedesk.png"><img src="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/servicedesk.gif" alt="Select automation and preview the start date question." width="420"></picture></a> | <a href="https://seos.studio"><picture><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/seos.png"><img src="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/seos.gif" alt="See a sample homepage score and the checks behind it." width="420"></picture></a> |

| [FirstReply.nl](https://firstreply.nl) | [1Creation.app](https://1creation.app) |
| :---: | :---: |
| <a href="https://firstreply.nl"><picture><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/firstreply.png"><img src="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/firstreply.gif" alt="See the demo inbox with sample conversations and customer details." width="420"></picture></a> | <a href="https://1creation.app"><picture><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/1creation.png"><img src="https://raw.githubusercontent.com/Jasonmohab-ali/anti-slop-nl/a8d215836973904af6789e1c68da430fc8729b07/docs/images/screens/1creation.gif" alt="Explore a sample landing page and the workspace features." width="420"></picture></a> |

[Prestige Player](https://github.com/Jasonmohab-ali/prestige-player) · [Big Buck Bunny](https://peach.blender.org/) © Blender Foundation · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)

<!-- jason-projects:end -->
