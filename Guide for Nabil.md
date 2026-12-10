# Guide for Nabil: getting started

This guide takes you from a computer with nothing installed to running the Paediatric Endocrine Formulary on your own machine and making changes with Claude's help. You don't need any coding experience.

Set aside about an hour for the first time through. You only do the setup once.

The steps are written for **Windows**. Where a Mac does it differently, there's a note.

---

## What you're setting up, in plain English

| Tool | What it is | A useful comparison |
| --- | --- | --- |
| **VS Code** | The program you work in. It shows the project's files and has a built-in terminal. | Word, but for website files |
| **Claude Code** | An AI assistant inside VS Code that can read the project, make changes and run commands for you. | A colleague who writes the code while you describe what you want |
| **Git** | Keeps a history of every change, so nothing is ever lost and any change can be undone. | Track changes, for a whole folder |
| **GitHub** | The website where the project's shared copy lives. Dan and you both sync with it. | A shared drive with version history and review tools |
| **Node.js** | The engine that runs the website on your computer while you work on it. | You install it and then forget about it |

---

## Part 1: Accounts (about 10 minutes)

### 1. Create a GitHub account

1. Go to [github.com/signup](https://github.com/signup) and create a free account. A personal email address is fine.
2. Send Dan your GitHub username.

### 2. Accept Dan's invitation

The project is private, so Dan needs to add you to it.

1. Dan adds you as a collaborator on the `endocrine-formulary` repository.
2. GitHub sends you an email. Click **Accept invitation**.
3. Check that you can open [github.com/dan-leach/endocrine-formulary](https://github.com/dan-leach/endocrine-formulary).

### 3. Get a Claude account that includes Claude Code

Claude Code needs a paid Claude plan (Pro or Max), or a Team or Enterprise seat. Ask Dan which account you should use before you pay for anything.

---

## Part 2: Install the software (about 20 minutes)

Install these in order and accept the default options unless a step says otherwise. If your work laptop won't let you install software, ask IT. You might be better using a personal computer for this project.

### 1. Git

1. Go to [git-scm.com/downloads](https://git-scm.com/downloads) and download Git for Windows.
2. Run the installer and click **Next** on every screen. The defaults are fine.

> **Mac:** open the **Terminal** app, type `git --version` and press Enter. If Git isn't installed, your Mac offers to install it. Click **Install**.

### 2. Node.js

1. Go to [nodejs.org](https://nodejs.org) and download the version marked **LTS** (long-term support).
2. Run the installer and accept the defaults.

### 3. VS Code

1. Go to [code.visualstudio.com](https://code.visualstudio.com) and download VS Code.
2. Run the installer. When asked, tick **Add "Open with Code" action** and **Add to PATH**.

### 4. Restart your computer

This makes sure all three programs can find each other.

### 5. Install the Claude Code extension in VS Code

1. Open VS Code.
2. Click the **Extensions** icon on the left (it looks like four squares), or press `Ctrl+Shift+X`.
3. Search for **Claude Code** and install the one published by **Anthropic**.
4. Install the **Vue - Official** extension the same way. It makes the project's files easier to read.
5. A Claude icon appears in the sidebar. Click it and follow the prompts to sign in with your Claude account.

### 6. Tell Git who you are (one time only)

Git labels every change with your name.

1. In VS Code, open the menu **Terminal > New Terminal**. A panel opens at the bottom of the window.
2. Type these two lines, pressing Enter after each one. Use your own name, and the email address from your GitHub account:

   ```
   git config --global user.name "Nabil Surname"
   git config --global user.email "you@example.com"
   ```

You can also just ask Claude: *"Set up my git name as … and my email as …"*.

---

## Part 3: Get the project onto your computer (about 10 minutes)

### 1. Make a folder for your projects

Create a folder called `Projects` in your user folder, for example `C:\Users\Nabil\Projects`.

> **Don't put it inside OneDrive, Dropbox or iCloud.** The project contains thousands of small files that syncing services struggle with, and Git already backs up your work to GitHub.

### 2. Clone (download) the project

1. In VS Code, open the **Command Palette** with `Ctrl+Shift+P` (Mac: `Cmd+Shift+P`).
2. Type **Git: Clone** and press Enter.
3. Choose **Clone from GitHub**. A browser window opens. Sign in to GitHub and click **Authorize**.
4. Pick **dan-leach/endocrine-formulary**.
5. Choose your `Projects` folder as the location.
6. When VS Code asks, click **Open**. If it asks whether you trust the authors, click **Yes, I trust the authors**.

### 3. Run the website

1. Open a terminal (**Terminal > New Terminal**).
2. Type this and press Enter. It downloads the project's building blocks and takes a minute or two. You only need to do it once (and again if Claude tells you the project's dependencies have changed):

   ```
   npm install
   ```

3. Then type:

   ```
   npm run dev
   ```

4. The terminal shows an address like `http://localhost:5173`. Hold `Ctrl` and click it. The formulary opens in your browser.

This is a private copy running only on your computer. Nobody else can see it, and nothing you do here can break anything. While `npm run dev` is running, the browser updates as soon as a file changes. To stop it, click in the terminal and press `Ctrl+C`.

Or skip the typing and ask Claude: *"Install the dependencies and start the dev server."*

---

## Part 4: Working with Claude Code

Open the Claude panel and describe what you want in normal English. Some examples:

- *"Explain how this project is organised, as if I'm not a developer."*
- *"Add a new monograph for levothyroxine, following the same layout as hydrocortisone. Use placeholder content."*
- *"On the somatropin page, change the key points box to appear above the red warning."*
- *"Something on the home page looks wrong. Here's what I see: … Can you fix it?"*

Tips:

- **Be specific.** Say which page, which section, and what you want instead.
- **Check the result in the browser** after each change.
- **Claude asks before it does certain things,** such as running commands. Read what it's asking. If you aren't sure, say no and ask it to explain.
- **Ask questions.** "What did you just change, and why?" is always a good question.
- **If a change goes wrong,** say *"Undo the changes you just made"*. Nothing is permanent until it has been saved to GitHub, and even then Git can recover old versions.

### The project's rules

Read [DEVELOPMENT_RULES.md](DEVELOPMENT_RULES.md) before making changes. The most important one: **all clinical content is static. No dose calculators or anything that takes in patient details.** That keeps the site from being regulated as a medical device. If you're not sure whether an idea breaks the rule, ask Dan first.

Also:

- **Never put real patient information** in the project, in Claude, or on GitHub.
- The example monographs are **demonstration content** and are not clinically checked.

---

## Part 5: Saving and sharing your work with Git and GitHub

Git saves your work in small, named steps. The usual routine:

| Step | Git term | What it means | What to ask Claude |
| --- | --- | --- | --- |
| 1 | **Branch** | Start a separate copy of the project for one piece of work, so the main version stays safe | *"Create a new branch called add-levothyroxine"* |
| 2 | **Commit** | Save a snapshot of your changes, with a short description | *"Commit these changes with a sensible message"* |
| 3 | **Push** | Upload your commits to GitHub | *"Push this branch to GitHub"* |
| 4 | **Pull request** | Ask Dan to review your branch and merge it into the main version | *"Open a pull request for this branch"* |
| 5 | **Pull** | Download the latest changes from GitHub before you start new work | *"Switch to main and pull the latest changes"* |

A good habit: **every time you start work, pull the latest changes first. Make one branch for each piece of work.**

You can also do all of this without Claude, using the **Source Control** icon in VS Code's sidebar (it looks like a branching line).

---

## Troubleshooting

| Problem | What to do |
| --- | --- |
| `npm` or `git` is "not recognized" | Restart VS Code. If that doesn't work, restart the computer. If it still doesn't work, reinstall Node.js or Git. |
| "running scripts is disabled on this system" (Windows) | In the terminal, run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` and answer **Y**. Or click the arrow next to the **+** in the terminal panel and choose **Command Prompt** instead. |
| The browser says the site can't be reached | Check that `npm run dev` is still running in the terminal. Start it again if not. |
| "Port 5173 is in use" | `npm run dev` is already running in another terminal. Use that one, or close it with `Ctrl+C`. |
| Git asks you to sign in | Sign in with your GitHub account in the browser window that opens. |
| Push is "rejected" or "permission denied" | Check that you accepted Dan's invitation (Part 1, step 2). |
| Anything else | Copy the error message into Claude and ask what it means. Message Dan if you're still stuck. |

---

## Words you'll hear

- **Repository (repo):** the project folder, including its full history.
- **Clone:** download a repository from GitHub to your computer.
- **Terminal:** a text window where you type commands. Claude can run them for you.
- **Dependencies / node_modules:** ready-made code the project builds on. `npm install` downloads it.
- **Dev server:** the local copy of the website that `npm run dev` starts.
- **Branch / commit / push / pull / pull request:** see Part 5.
- **Merge:** combine a branch's changes into the main version.
- **Vue and Vite:** the tools the website is built with. You don't need to learn them. Claude knows them well.
