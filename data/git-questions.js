const gitQuestions = {
    easy: [
        {
            id: 1,
            question: "What is Git and why is it used?",
            answer: `## What is Git?

Git is a distributed version control system for tracking changes in source code.

**Key Concepts:**
- **Repository**: Project folder with version history
- **Commit**: Snapshot of changes with message
- **Branch**: Independent line of development
- **Remote**: Shared repository (GitHub, GitLab)

**Why Use Git:**
- Track all changes with history
- Collaborate with multiple developers
- Revert to previous versions
- Work on features independently
- Merge changes from different sources

**Basic Commands:**
\`\`\`bash
# Initialize repository
git init

# Clone existing repository
git clone https://github.com/user/repo.git

# Check status
git status

# Add files to staging
git add .

# Commit changes
git commit -m "Your message"

# Push to remote
git push origin main
\`\`\`

**Git vs Other VCS:**
| Feature | Git | SVN |
|---------|-----|-----|
| Type | Distributed | Centralized |
| Speed | Fast | Slower |
| Branching | Lightweight | Heavy |
| Offline | Full support | Limited |`
        },
        {
            id: 2,
            question: "What is the difference between git add, git commit, and git push?",
            answer: `## Git Workflow: Add, Commit, Push

**Three Stages:**
\`\`\`
Working Directory → Staging Area → Local Repo → Remote Repo
     (git add)       (git commit)    (git push)
\`\`\`

**git add:**
\`\`\`bash
# Add specific file
git add filename.js

# Add all changes
git add .

# Add with pattern
git add *.js

# Interactive add
git add -p
\`\`\`

**git commit:**
\`\`\`bash
# Commit with message
git commit -m "Add new feature"

# Add and commit together
git commit -am "Fix bug"

# Amend last commit
git commit --amend -m "New message"
\`\`\`

**git push:**
\`\`\`bash
# Push to remote
git push origin main

# Force push (careful!)
git push -f origin main

# Push and set upstream
git push -u origin feature-branch
\`\`\`

**Visual Flow:**
\`\`\`
[Edit files] → git add → [Staging] → git commit → [Local] → git push → [Remote]
\`\`\`

**Key Points:**
- \`add\` stages changes for commit
- \`commit\` saves staged changes locally
- \`push\` uploads commits to remote`
        },
        {
            id: 3,
            question: "What is a branch in Git?",
            answer: `## Git Branches

A branch is an independent line of development.

**Creating Branches:**
\`\`\`bash
# Create new branch
git branch feature-login

# Create and switch to branch
git checkout -b feature-login
# or (newer)
git switch -c feature-login
\`\`\`

**Switching Branches:**
\`\`\`bash
# Switch to branch
git checkout main
# or
git switch main
\`\`\`

**Listing Branches:**
\`\`\`bash
# Local branches
git branch

# Remote branches
git branch -r

# All branches
git branch -a
\`\`\`

**Deleting Branches:**
\`\`\`bash
# Delete local branch
git branch -d feature-login

# Force delete
git branch -D feature-login

# Delete remote branch
git push origin --delete feature-login
\`\`\`

**Branch Naming:**
\`\`\`
feature/login-page
bugfix/header-overflow
hotfix/security-patch
release/v1.2.0
\`\`\`

**Why Use Branches:**
- Isolate feature development
- Fix bugs without affecting main code
- Experiment without risk
- Enable parallel development`
        },
        {
            id: 4,
            question: "How do you merge branches in Git?",
            answer: `## Merging Branches

**Basic Merge:**
\`\`\`bash
# Switch to target branch
git checkout main

# Merge feature branch into main
git merge feature-login
\`\`\`

**Merge Types:**

**Fast-Forward Merge:**
\`\`\`bash
# When main hasn't changed
git merge feature-login
# Creates linear history

# Before:
# main: A -> B
#              \\
# feature:       C -> D

# After:
# main: A -> B -> C -> D
\`\`\`

**Three-Way Merge:**
\`\`\`bash
# When both branches have changes
git merge feature-login
# Creates merge commit

# Before:
# main: A -> B -> E
#              \\
# feature:       C -> D

# After:
# main: A -> B -> E -> M
#              \\     /
# feature:       C -> D
\`\`\`

**Merge Options:**
\`\`\`bash
# No fast-forward (always create merge commit)
git merge --no-ff feature-login

# Squash all commits into one
git merge --squash feature-login
git commit -m "Merged feature"

# Abort merge
git merge --abort
\`\`\``
        },
        {
            id: 5,
            question: "What is git pull and git fetch?",
            answer: `## Git Pull vs Fetch

**git fetch:**
Downloads changes but doesn't merge.

\`\`\`bash
# Fetch all remotes
git fetch

# Fetch specific remote
git fetch origin

# Fetch specific branch
git fetch origin main
\`\`\`

**git pull:**
Fetches and merges changes.

\`\`\`bash
# Pull from current upstream
git pull

# Pull from specific remote/branch
git pull origin main

# Pull with rebase instead of merge
git pull --rebase origin main
\`\`\`

**Comparison:**
\`\`\`
git fetch = Download commits (safe)
git pull  = git fetch + git merge (modifies working directory)
\`\`\`

**When to Use:**

| Command | Use Case |
|---------|----------|
| fetch | Check for changes without modifying |
| fetch | Before comparing branches |
| pull | Update your branch with remote |
| pull --rebase | Keep linear history |

**Safe Workflow:**
\`\`\`bash
# Fetch first to see changes
git fetch origin

# Check what changed
git log HEAD..origin/main

# Then merge or rebase
git merge origin/main
\`\`\``
        },
        {
            id: 6,
            question: "How do you resolve merge conflicts?",
            answer: `## Resolving Merge Conflicts

**When Conflicts Occur:**
\`\`\`bash
git merge feature-branch
# Auto-merging file.js
# CONFLICT (content): Merge conflict in file.js
\`\`\`

**Conflict Markers:**
\`\`\`javascript
<<<<<<< HEAD
// Your current branch code
const value = "main";
=======
// Incoming branch code  
const value = "feature";
>>>>>>> feature-branch
\`\`\`

**Resolution Process:**
\`\`\`bash
# 1. See conflicted files
git status

# 2. Open and edit conflicted files
# Remove markers and choose correct code

# 3. Mark as resolved
git add file.js

# 4. Complete the merge
git commit -m "Resolved merge conflict"
\`\`\`

**Resolved Code:**
\`\`\`javascript
// After manual resolution
const value = "merged-value";
\`\`\`

**Using Tools:**
\`\`\`bash
# VS Code merge editor
code file.js

# Git mergetool
git mergetool

# Accept theirs or ours
git checkout --theirs file.js
git checkout --ours file.js
\`\`\`

**Abort Merge:**
\`\`\`bash
git merge --abort
\`\`\``
        },
        {
            id: 7,
            question: "What is .gitignore?",
            answer: `## .gitignore File

Specifies files Git should ignore.

**Basic Patterns:**
\`\`\`gitignore
# Single file
secret.txt

# File extension
*.log

# Directory
node_modules/

# Negation (don't ignore)
!important.log

# Wildcard
*.temp
build/**/*.js

# Comments start with #
\`\`\`

**Common .gitignore:**
\`\`\`gitignore
# Dependencies
node_modules/
vendor/

# Build outputs
dist/
build/
*.min.js

# Environment
.env
.env.local

# IDE
.vscode/
.idea/
*.swp

# OS files
.DS_Store
Thumbs.db

# Logs
*.log
npm-debug.log*

# Testing
coverage/
\`\`\`

**Global .gitignore:**
\`\`\`bash
# Create global gitignore
git config --global core.excludesfile ~/.gitignore_global
\`\`\`

**Ignore Tracked Files:**
\`\`\`bash
# Stop tracking but keep file
git rm --cached filename.txt

# Stop tracking directory
git rm -r --cached node_modules/
\`\`\``
        },
        {
            id: 8,
            question: "What is git stash?",
            answer: `## Git Stash

Temporarily save uncommitted changes.

**Basic Usage:**
\`\`\`bash
# Stash changes
git stash

# Stash with message
git stash save "WIP: login feature"

# Include untracked files
git stash -u

# Include ignored files too
git stash -a
\`\`\`

**Retrieve Stash:**
\`\`\`bash
# Apply most recent stash (keep in stash)
git stash apply

# Apply and remove from stash
git stash pop

# Apply specific stash
git stash apply stash@{2}
\`\`\`

**Manage Stashes:**
\`\`\`bash
# List all stashes
git stash list

# Show stash contents
git stash show
git stash show -p  # with diff

# Drop specific stash
git stash drop stash@{0}

# Clear all stashes
git stash clear
\`\`\`

**Stash to Branch:**
\`\`\`bash
# Create branch from stash
git stash branch new-branch-name
\`\`\`

**Use Cases:**
- Switch branches with uncommitted work
- Pull latest changes without committing
- Quick context switch
- Save experimental changes`
        },
        {
            id: 9,
            question: "What is the difference between git reset and git revert?",
            answer: `## Git Reset vs Revert

**git reset:**
Moves HEAD and optionally modifies staging/working directory.

\`\`\`bash
# Soft: keep changes staged
git reset --soft HEAD~1

# Mixed (default): keep changes unstaged
git reset HEAD~1

# Hard: discard all changes
git reset --hard HEAD~1
\`\`\`

**git revert:**
Creates new commit that undoes changes.

\`\`\`bash
# Revert specific commit
git revert abc123

# Revert without auto-commit
git revert -n abc123
\`\`\`

**Key Differences:**

| Aspect | reset | revert |
|--------|-------|--------|
| History | Rewrites | Preserves |
| Creates commit | No | Yes |
| Safe for pushed | No | Yes |
| Use case | Local cleanup | Undo public commits |

**Visual Example:**
\`\`\`
# Before: A -> B -> C -> D (HEAD)

# reset --hard HEAD~2
# After: A -> B (HEAD)
# C and D are gone!

# revert HEAD~1 (revert C)
# After: A -> B -> C -> D -> C' (HEAD)
# C' undoes changes from C
\`\`\`

**Best Practices:**
- Use \`reset\` only on local/unpushed commits
- Use \`revert\` for shared/pushed commits
- Always \`reset --hard\` carefully`
        },
        {
            id: 10,
            question: "How do you view commit history?",
            answer: `## Viewing Git History

**Basic Log:**
\`\`\`bash
# Full log
git log

# One line per commit
git log --oneline

# Last N commits
git log -5
\`\`\`

**Formatted Log:**
\`\`\`bash
# Graph view
git log --oneline --graph --all

# Custom format
git log --pretty=format:"%h - %an, %ar : %s"

# Date range
git log --since="2024-01-01" --until="2024-02-01"
\`\`\`

**Filter Log:**
\`\`\`bash
# By author
git log --author="John"

# By message
git log --grep="bugfix"

# By file
git log -- path/to/file.js

# Changes to specific function
git log -p -S "functionName"
\`\`\`

**View Specific Commit:**
\`\`\`bash
# Show commit details
git show abc123

# Show file at commit
git show abc123:path/to/file.js
\`\`\`

**Useful Aliases:**
\`\`\`bash
git config --global alias.lg "log --oneline --graph --all"
git config --global alias.last "log -1 HEAD"
\`\`\`

**Compare:**
\`\`\`bash
# Between commits
git diff abc123..def456

# Between branches
git diff main..feature
\`\`\``
        }
    ],
    medium: [
        {
            id: 11,
            question: "What is git rebase and when should you use it?",
            answer: `## Git Rebase

Rebase moves commits to a new base commit.

**Basic Rebase:**
\`\`\`bash
# On feature branch
git checkout feature
git rebase main

# Before:
# main:    A -> B -> C
#               \\
# feature:       D -> E

# After:
# main:    A -> B -> C
#                    \\
# feature:            D' -> E'
\`\`\`

**Interactive Rebase:**
\`\`\`bash
# Rebase last 3 commits
git rebase -i HEAD~3

# Opens editor:
pick abc123 First commit
pick def456 Second commit
pick ghi789 Third commit

# Commands:
# p, pick = use commit
# r, reword = edit message
# e, edit = stop for amending
# s, squash = combine with previous
# f, fixup = combine, discard message
# d, drop = remove commit
\`\`\`

**Rebase vs Merge:**
| Aspect | Rebase | Merge |
|--------|--------|-------|
| History | Linear | Preserves branches |
| Commits | Rewrites | Creates merge commit |
| Suitable for | Local/feature branches | Shared branches |

**Golden Rule:**
> Never rebase public/shared branches

**Use Cases:**
- Keep feature branch up to date
- Clean up commits before merging
- Create linear history`
        },
        {
            id: 12,
            question: "How do you cherry-pick commits?",
            answer: `## Git Cherry-Pick

Apply specific commits from one branch to another.

**Basic Cherry-Pick:**
\`\`\`bash
# Apply single commit
git cherry-pick abc123

# Apply multiple commits
git cherry-pick abc123 def456

# Apply range of commits
git cherry-pick abc123..def456
\`\`\`

**Options:**
\`\`\`bash
# No auto-commit
git cherry-pick -n abc123

# Edit commit message
git cherry-pick -e abc123

# Append original hash to message
git cherry-pick -x abc123
\`\`\`

**Handling Conflicts:**
\`\`\`bash
# After resolving conflicts
git add .
git cherry-pick --continue

# Abort cherry-pick
git cherry-pick --abort

# Skip current commit
git cherry-pick --skip
\`\`\`

**Use Cases:**
\`\`\`bash
# Hotfix from develop to main
git checkout main
git cherry-pick hotfix-commit

# Port feature to release branch
git checkout release-1.0
git cherry-pick feature-commit
\`\`\`

**Example Workflow:**
\`\`\`
# main:    A -> B -> C
# feature: A -> B -> D -> E -> F

# Cherry-pick E to main
git checkout main
git cherry-pick E

# main:    A -> B -> C -> E'
\`\`\`

**Caution:**
- Creates duplicate commits
- Avoid if commits will be merged later`
        },
        {
            id: 13,
            question: "What are Git hooks?",
            answer: `## Git Hooks

Scripts that run at specific Git events.

**Hook Locations:**
\`\`\`
.git/hooks/
├── pre-commit
├── prepare-commit-msg
├── commit-msg
├── post-commit
├── pre-push
└── ...
\`\`\`

**Common Hooks:**

**pre-commit:**
\`\`\`bash
#!/bin/sh
# Run linting before commit
npm run lint

# Run tests
npm test

# Prevent commit if checks fail
if [ $? -ne 0 ]; then
    echo "Pre-commit checks failed"
    exit 1
fi
\`\`\`

**commit-msg:**
\`\`\`bash
#!/bin/sh
# Validate commit message format
MESSAGE=$(cat $1)
PATTERN="^(feat|fix|docs|style|refactor|test|chore): .{10,}"

if ! echo "$MESSAGE" | grep -Eq "$PATTERN"; then
    echo "Invalid commit message format"
    echo "Use: type: description (min 10 chars)"
    exit 1
fi
\`\`\`

**pre-push:**
\`\`\`bash
#!/bin/sh
# Run tests before push
npm test
exit $?
\`\`\`

**Using Husky:**
\`\`\`bash
npx husky install
npx husky add .husky/pre-commit "npm run lint"
npx husky add .husky/commit-msg "npx commitlint --edit $1"
\`\`\`

**package.json:**
\`\`\`json
{
    "scripts": {
        "prepare": "husky install"
    }
}
\`\`\``
        },
        {
            id: 14,
            question: "How do you use git bisect?",
            answer: `## Git Bisect

Binary search to find commit that introduced a bug.

**Manual Bisect:**
\`\`\`bash
# Start bisect
git bisect start

# Mark current (bad) commit
git bisect bad

# Mark known good commit
git bisect good v1.0.0

# Git checks out middle commit
# Test it, then:
git bisect good  # if working
git bisect bad   # if broken

# Repeat until found
# Git output: abc123 is the first bad commit

# End bisect
git bisect reset
\`\`\`

**Automated Bisect:**
\`\`\`bash
# Run script to test each commit
git bisect start HEAD v1.0.0
git bisect run npm test

# Script must return:
# 0 = good commit
# 1-124, 126-127 = bad commit
# 125 = skip this commit
\`\`\`

**Custom Test Script:**
\`\`\`bash
#!/bin/bash
# bisect-test.sh

npm install
npm run build

if npm test; then
    exit 0  # good
else
    exit 1  # bad
fi
\`\`\`

**Bisect Log:**
\`\`\`bash
# View bisect history
git bisect log

# Replay bisect
git bisect replay bisect.log

# Skip problematic commit
git bisect skip
\`\`\`

**Example:**
\`\`\`
# 100 commits to search
# Binary search = max 7 tests (log2(100))
# vs 100 tests linear search
\`\`\``
        },
        {
            id: 15,
            question: "What is git reflog and how do you use it?",
            answer: `## Git Reflog

Records all HEAD movements - your safety net.

**View Reflog:**
\`\`\`bash
# Show reflog
git reflog

# Output:
abc123 HEAD@{0}: commit: Add feature
def456 HEAD@{1}: checkout: moving from main to feature
ghi789 HEAD@{2}: reset: moving to HEAD~2
\`\`\`

**Recover Lost Commits:**
\`\`\`bash
# Accidentally reset/deleted commits
git reset --hard HEAD~3

# Find lost commit in reflog
git reflog
# Found: abc123 HEAD@{1}: commit: Important work

# Recover it
git checkout abc123
# or
git reset --hard abc123
\`\`\`

**Recover Deleted Branch:**
\`\`\`bash
# Delete branch accidentally
git branch -D feature-branch

# Find in reflog
git reflog | grep feature

# Recreate branch
git checkout -b feature-branch abc123
\`\`\`

**Reflog Options:**
\`\`\`bash
# Show for specific branch
git reflog show feature-branch

# Show with dates
git reflog --date=iso

# Expire old entries (careful!)
git reflog expire --expire=now --all
\`\`\`

**Common Recovery:**
\`\`\`bash
# Undo last operation
git reset --hard HEAD@{1}

# Go back to before rebase
git reset --hard ORIG_HEAD
\`\`\`

**Important:**
- Reflog is local only
- Entries expire (default 90 days)
- Always check reflog before gc`
        },
        {
            id: 16,
            question: "What are Git submodules?",
            answer: `## Git Submodules

Include one repository inside another.

**Add Submodule:**
\`\`\`bash
git submodule add https://github.com/user/lib.git libs/lib
git commit -m "Add lib submodule"
\`\`\`

**Clone with Submodules:**
\`\`\`bash
# During clone
git clone --recurse-submodules https://github.com/user/repo.git

# After clone
git submodule init
git submodule update
# or both:
git submodule update --init --recursive
\`\`\`

**Update Submodule:**
\`\`\`bash
# Update specific submodule
cd libs/lib
git pull origin main
cd ../..
git add libs/lib
git commit -m "Update lib submodule"

# Update all submodules
git submodule update --remote
\`\`\`

**.gitmodules File:**
\`\`\`ini
[submodule "libs/lib"]
    path = libs/lib
    url = https://github.com/user/lib.git
    branch = main
\`\`\`

**Remove Submodule:**
\`\`\`bash
# Remove entry from .gitmodules
git rm libs/lib
rm -rf .git/modules/libs/lib
git commit -m "Remove lib submodule"
\`\`\`

**Use Cases:**
- Shared libraries between projects
- Third-party dependencies
- Monorepo components

**Drawbacks:**
- Complex workflows
- Nested repos confusing
- Consider npm/package managers instead`
        },
        {
            id: 17,
            question: "How do you squash commits?",
            answer: `## Squashing Commits

Combine multiple commits into one.

**Interactive Rebase (Recommended):**
\`\`\`bash
# Squash last 3 commits
git rebase -i HEAD~3

# Editor opens:
pick abc123 Add feature part 1
squash def456 Add feature part 2
squash ghi789 Fix typo

# Change 'pick' to 'squash' or 's'
# Save and edit combined message
\`\`\`

**Fixup (Discard Messages):**
\`\`\`bash
# Interactive rebase with fixup
pick abc123 Add feature
fixup def456 Fix typo
fixup ghi789 More fixes

# Only keeps first commit's message
\`\`\`

**Soft Reset Method:**
\`\`\`bash
# Reset but keep changes staged
git reset --soft HEAD~3

# Commit all at once
git commit -m "Combined commit message"
\`\`\`

**Merge Squash:**
\`\`\`bash
# On main branch
git merge --squash feature-branch
git commit -m "Add feature (squashed)"
\`\`\`

**Autosquash:**
\`\`\`bash
# Commit as fixup
git commit --fixup=abc123
git commit --squash=abc123

# Later, auto-arrange
git rebase -i --autosquash HEAD~5
\`\`\`

**Best Practices:**
- Squash WIP commits before PR
- Keep meaningful commits separate
- Never squash shared/pushed commits`
        },
        {
            id: 18,
            question: "What is git worktree?",
            answer: `## Git Worktree

Manage multiple working directories from one repository.

**Create Worktree:**
\`\`\`bash
# Create worktree for existing branch
git worktree add ../feature-work feature-branch

# Create worktree with new branch
git worktree add -b hotfix ../hotfix-work main

# Create detached HEAD worktree
git worktree add --detach ../temp-work v1.0.0
\`\`\`

**List Worktrees:**
\`\`\`bash
git worktree list

# Output:
/path/to/main      abc123 [main]
/path/to/feature   def456 [feature]
/path/to/hotfix    ghi789 [hotfix]
\`\`\`

**Remove Worktree:**
\`\`\`bash
# Remove worktree
git worktree remove ../feature-work

# Force remove
git worktree remove -f ../feature-work

# Prune stale worktrees
git worktree prune
\`\`\`

**Use Cases:**
\`\`\`bash
# Work on hotfix while feature in progress
# Main repo: working on feature
cd project
git status  # on feature branch

# Create worktree for hotfix
git worktree add ../hotfix-123 -b hotfix/123 main
cd ../hotfix-123
# Fix bug, commit, push
cd ../project
git worktree remove ../hotfix-123
\`\`\`

**Benefits:**
- No stashing required
- Parallel development
- Context switching without cleanup
- Share .git folder (saves space)`
        },
        {
            id: 19,
            question: "How do you write good commit messages?",
            answer: `## Writing Good Commit Messages

**Conventional Commits:**
\`\`\`
<type>(<scope>): <subject>

<body>

<footer>
\`\`\`

**Types:**
- **feat**: New feature
- **fix**: Bug fix
- **docs**: Documentation
- **style**: Formatting (not CSS)
- **refactor**: Code restructure
- **test**: Adding tests
- **chore**: Maintenance

**Examples:**
\`\`\`
feat(auth): add OAuth2 login support

Implement Google and GitHub OAuth2 authentication.
- Add OAuth2 service
- Create login buttons
- Handle callback routes

Closes #123
\`\`\`

\`\`\`
fix(cart): prevent duplicate items

Previously, clicking "Add to Cart" rapidly would add
multiple entries. Now uses debouncing and server-side
validation.

Fixes #456
\`\`\`

**Best Practices:**
1. Use imperative mood: "Add feature" not "Added feature"
2. Subject line: 50 chars max
3. Body: wrap at 72 chars
4. Explain why, not what
5. Reference issues

**Bad Examples:**
\`\`\`
❌ "Fixed stuff"
❌ "WIP"
❌ "asdfasdf"
❌ "Updated files"
\`\`\`

**Commitlint Setup:**
\`\`\`bash
npm install --save-dev @commitlint/cli @commitlint/config-conventional

# commitlint.config.js
module.exports = {
    extends: ['@commitlint/config-conventional']
};
\`\`\``
        },
        {
            id: 20,
            question: "What is git blame and how do you use it?",
            answer: `## Git Blame

Show who last modified each line of a file.

**Basic Usage:**
\`\`\`bash
git blame filename.js

# Output:
# abc123 (John Doe 2024-01-15) function add() {
# def456 (Jane Doe 2024-02-01)   return a + b;
# abc123 (John Doe 2024-01-15) }
\`\`\`

**Options:**
\`\`\`bash
# Show specific lines
git blame -L 10,20 filename.js

# Show email instead of name
git blame -e filename.js

# Ignore whitespace changes
git blame -w filename.js

# Show original commit (before move/copy)
git blame -M filename.js
git blame -C filename.js
\`\`\`

**Ignore Commits:**
\`\`\`bash
# Create .git-blame-ignore-revs
abc123 # Formatting commit
def456 # Large refactor

# Use ignore file
git blame --ignore-revs-file .git-blame-ignore-revs filename.js

# Configure globally
git config blame.ignoreRevsFile .git-blame-ignore-revs
\`\`\`

**VS Code:**
- GitLens extension shows blame inline
- Gutter indicators for each line

**Use Cases:**
- Find who wrote specific code
- Understand code history
- Track down bug introduction
- Code review context

**Note:**
Blame shows last change, not original author.
Use \`git log -p\` for full history.`
        }
    ],
    hard: [
        {
            id: 21,
            question: "How do you recover from a force push disaster?",
            answer: `## Recovering from Force Push

**Scenario:**
\`\`\`bash
# Someone force pushed, overwriting commits
git push -f origin main
\`\`\`

**Method 1: Reflog (if you have old state):**
\`\`\`bash
# Find commit before force push
git reflog
# abc123 HEAD@{1}: pull before disaster

# Reset to that commit
git reset --hard abc123

# Force push to fix
git push -f origin main
\`\`\`

**Method 2: Teammate's Local Copy:**
\`\`\`bash
# Teammate with old commits
git push -f origin main

# Or fetch their state
git fetch teammate main
git reset --hard teammate/main
\`\`\`

**Method 3: GitHub Recovery:**
\`\`\`bash
# GitHub keeps refs for ~90 days
# Find SHA from PR, commit URL, or events API
curl -H "Authorization: token TOKEN" \\
  https://api.github.com/repos/owner/repo/events

# Reset to that SHA
git reset --hard OLD_SHA
git push -f origin main
\`\`\`

**Prevention:**
\`\`\`bash
# Protected branches (GitHub/GitLab)
# Require PR before merge

# Force push lease (safer)
git push --force-with-lease origin main
# Fails if someone else pushed

# Pre-push hook
#!/bin/sh
branch=$(git rev-parse --abbrev-ref HEAD)
if [ "$branch" = "main" ]; then
    echo "Cannot push directly to main"
    exit 1
fi
\`\`\`

**Team Recovery:**
\`\`\`bash
# All teammates
git fetch origin
git reset --hard origin/main
\`\`\``
        },
        {
            id: 22,
            question: "How do you write complex Git aliases?",
            answer: `## Advanced Git Aliases

**Basic Aliases:**
\`\`\`bash
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.st status
git config --global alias.cm "commit -m"
\`\`\`

**Complex Aliases:**
\`\`\`ini
# .gitconfig
[alias]
    # Pretty log
    lg = log --oneline --graph --all --decorate
    
    # Show recent branches
    recent = branch --sort=-committerdate --format='%(committerdate:relative)%09%(refname:short)'
    
    # Undo last commit (keep changes)
    undo = reset --soft HEAD~1
    
    # Show changed files
    changed = diff --name-only
    
    # Clean merged branches
    cleanup = "!git branch --merged | grep -v '\\*\\|main\\|master' | xargs -n 1 git branch -d"
\`\`\`

**Shell Command Aliases:**
\`\`\`ini
[alias]
    # Run shell command (!)
    
    # Find commits by message
    find = "!f() { git log --oneline --grep=\"$1\"; }; f"
    
    # Create and checkout branch
    cob = "!f() { git checkout -b \"$1\" 2>/dev/null || git checkout \"$1\"; }; f"
    
    # Show who contributed
    contributors = shortlog -sne
    
    # Interactive add
    ia = add -p
    
    # Sync with upstream
    sync = "!git fetch upstream && git rebase upstream/main"
    
    # Open file in browser (GitHub)
    browse = "!f() { \
        REMOTE=$(git config --get remote.origin.url); \
        URL=$(echo $REMOTE | sed 's/\\.git$//'); \
        open \"$URL/blob/$(git rev-parse --abbrev-ref HEAD)/$1\"; \
    }; f"
\`\`\`

**Complex Functions:**
\`\`\`ini
[alias]
    # Fixup commit
    fixup = "!f() { git commit --fixup=$1 && GIT_EDITOR=true git rebase -i --autosquash $1^; }; f"
    
    # WIP commit
    wip = "!git add -A && git commit -m 'WIP [skip ci]'"
    unwip = "!git log -1 --format='%s' | grep -q '^WIP' && git reset HEAD~1"
\`\`\``
        },
        {
            id: 23,
            question: "How do you implement Git workflow strategies?",
            answer: `## Git Workflow Strategies

**GitFlow:**
\`\`\`
main ──────●────────●────────────●───
            \\      /            /
release      ●────●            /
              \\              /
develop ──●────●────●────●────●───
           \\      /
feature     ●────●
\`\`\`

\`\`\`bash
# Feature development
git checkout -b feature/login develop
# ... work ...
git checkout develop
git merge --no-ff feature/login

# Release
git checkout -b release/1.0 develop
# ... testing, fixes ...
git checkout main
git merge --no-ff release/1.0
git tag -a v1.0.0

# Hotfix
git checkout -b hotfix/security main
# ... fix ...
git checkout main
git merge --no-ff hotfix/security
git checkout develop
git merge --no-ff hotfix/security
\`\`\`

**Trunk-Based Development:**
\`\`\`
main ───●───●───●───●───●───●───●───
         \\   /  \\   /  \\   /
feature   ●─●    ●─●    ●─●
(short-lived)
\`\`\`

\`\`\`bash
# Short-lived feature branches
git checkout -b feat/button main
# ... work (< 1 day) ...
git checkout main
git merge feat/button
git push

# Feature flags for incomplete work
if (featureFlags.newCheckout) {
    // new code
}
\`\`\`

**GitHub Flow:**
\`\`\`bash
# Simple: main + feature branches + PRs
git checkout -b feature main
# ... work ...
git push -u origin feature
# Open PR, review, merge
\`\`\`

**Comparison:**
| | GitFlow | Trunk | GitHub Flow |
|-|---------|-------|-------------|
| Complexity | High | Low | Low |
| Releases | Scheduled | Continuous | Continuous |
| Branches | Many | Few | Few |`
        },
        {
            id: 24,
            question: "How do you handle large files and repositories?",
            answer: `## Large Files & Repositories

**Git LFS (Large File Storage):**
\`\`\`bash
# Install Git LFS
git lfs install

# Track large files
git lfs track "*.psd"
git lfs track "*.zip"
git lfs track "assets/**"

# Add .gitattributes
git add .gitattributes
git commit -m "Configure Git LFS"

# Push with LFS
git add large-file.psd
git commit -m "Add design file"
git push
\`\`\`

**.gitattributes:**
\`\`\`
*.psd filter=lfs diff=lfs merge=lfs -text
*.zip filter=lfs diff=lfs merge=lfs -text
videos/** filter=lfs diff=lfs merge=lfs -text
\`\`\`

**Shallow Clone:**
\`\`\`bash
# Clone with limited history
git clone --depth 1 https://github.com/user/repo.git

# Clone single branch
git clone --single-branch --branch main url

# Deepen later if needed
git fetch --deepen 100
git fetch --unshallow
\`\`\`

**Sparse Checkout:**
\`\`\`bash
# Clone with sparse checkout
git clone --sparse url

# Configure directories to include
git sparse-checkout init --cone
git sparse-checkout set src/components docs

# Add more directories
git sparse-checkout add tests
\`\`\`

**Cleanup Repository:**
\`\`\`bash
# Find large files
git rev-list --objects --all | \\
    git cat-file --batch-check | \\
    sort -k3 -n | tail -20

# Remove file from all history (BFG)
bfg --delete-files huge-file.zip
git reflog expire --expire=now --all
git gc --prune=now --aggressive
\`\`\`

**Monorepo Tools:**
- Turborepo, Nx, Lerna for JS
- Sparse checkouts for selective work`
        },
        {
            id: 25,
            question: "How do you debug complex Git issues?",
            answer: `## Debugging Git Issues

**Git Debug Logging:**
\`\`\`bash
# Enable trace logging
GIT_TRACE=1 git status
GIT_TRACE=1 git pull

# More detailed
GIT_TRACE_PACKET=1 git push
GIT_TRACE_PERFORMANCE=1 git status

# SSH debugging
GIT_SSH_COMMAND="ssh -vvv" git fetch
\`\`\`

**Check Git Configuration:**
\`\`\`bash
# Show all config
git config --list --show-origin

# Check specific config
git config --get remote.origin.url

# Verify credential helper
git config credential.helper
\`\`\`

**Verify Repository Integrity:**
\`\`\`bash
# File system check
git fsck

# Full check with unreachable objects
git fsck --full --unreachable

# Verify pack integrity
git verify-pack -v .git/objects/pack/*.idx
\`\`\`

**Common Issues:**

**Detached HEAD:**
\`\`\`bash
# Check if detached
git branch
# * (HEAD detached at abc123)

# Reattach
git checkout main
# Or save work first
git checkout -b recovered-work
\`\`\`

**Merge vs Rebase Conflicts:**
\`\`\`bash
# Check status
git status

# View merge base
git merge-base main feature

# Show conflicting changes
git diff --name-only --diff-filter=U
\`\`\`

**Permission/Line Ending:**
\`\`\`bash
# Reset file permissions
git config core.filemode false

# Fix line endings
git config core.autocrlf input
git rm --cached -r .
git reset --hard
\`\`\``
        },
        {
            id: 26,
            question: "How do you implement Git CI/CD integration?",
            answer: `## Git CI/CD Integration

**GitHub Actions:**
\`\`\`yaml
# .github/workflows/ci.yml
name: CI/CD Pipeline

on:
    push:
        branches: [main]
    pull_request:
        branches: [main]

jobs:
    test:
        runs-on: ubuntu-latest
        steps:
            - uses: actions/checkout@v4
              with:
                  fetch-depth: 0  # Full history for git
            
            - name: Get changed files
              id: changed
              run: |
                  if [ "${{ github.event_name }}" == "pull_request" ]; then
                      CHANGED=$(git diff --name-only ${{ github.event.pull_request.base.sha }} HEAD)
                  else
                      CHANGED=$(git diff --name-only HEAD~1 HEAD)
                  fi
                  echo "files=$CHANGED" >> $GITHUB_OUTPUT
            
            - name: Test only changed packages
              run: |
                  if echo "${{ steps.changed.outputs.files }}" | grep -q "^packages/api/"; then
                      npm test --workspace=api
                  fi
    
    deploy:
        needs: test
        if: github.ref == 'refs/heads/main'
        runs-on: ubuntu-latest
        steps:
            - name: Deploy
              run: ./deploy.sh
\`\`\`

**Branch Protection:**
\`\`\`yaml
# Branch settings via API or UI
- Require pull request
- Require status checks
- Require signed commits
- Prevent force push
\`\`\`

**Semantic Release:**
\`\`\`yaml
- name: Semantic Release
  uses: cycjimmy/semantic-release-action@v4
  env:
      GITHUB_TOKEN: \${{ secrets.GITHUB_TOKEN }}
      NPM_TOKEN: \${{ secrets.NPM_TOKEN }}
\`\`\`

**Git in CI:**
\`\`\`bash
# Get version from tag
VERSION=$(git describe --tags --abbrev=0)

# Get commit hash
COMMIT=$(git rev-parse --short HEAD)

# Check if running on tag
if [ -n "$(git tag --points-at HEAD)" ]; then
    echo "Running on tag"
fi
\`\`\``
        },
        {
            id: 27,
            question: "How do you implement signed commits?",
            answer: `## Signed Commits

**GPG Setup:**
\`\`\`bash
# Generate GPG key
gpg --full-generate-key

# List keys
gpg --list-secret-keys --keyid-format=long

# Export public key (add to GitHub)
gpg --armor --export ABC123DEF456

# Configure Git
git config --global user.signingkey ABC123DEF456
git config --global commit.gpgsign true
\`\`\`

**Sign Commits:**
\`\`\`bash
# Sign single commit
git commit -S -m "Signed commit"

# Verify signature
git log --show-signature

# Auto-sign all commits
git config --global commit.gpgsign true
\`\`\`

**SSH Signing (Git 2.34+):**
\`\`\`bash
# Use SSH key for signing
git config --global gpg.format ssh
git config --global user.signingkey ~/.ssh/id_ed25519.pub

# Allowed signers file
git config --global gpg.ssh.allowedSignersFile ~/.ssh/allowed_signers

# allowed_signers format:
# email@example.com ssh-ed25519 AAAA...
\`\`\`

**Sign Tags:**
\`\`\`bash
# Create signed tag
git tag -s v1.0.0 -m "Release 1.0.0"

# Verify tag
git tag -v v1.0.0
\`\`\`

**GitHub Verification:**
\`\`\`bash
# Add GPG key to GitHub
# Settings -> SSH and GPG keys -> New GPG key
# Paste output of: gpg --armor --export KEY_ID

# Commits show "Verified" badge
\`\`\`

**CI/CD Signing:**
\`\`\`yaml
steps:
    - name: Import GPG key
      run: echo "$GPG_KEY" | gpg --import
      env:
          GPG_KEY: \${{ secrets.GPG_KEY }}
    
    - name: Configure signing
      run: git config commit.gpgsign true
\`\`\``
        },
        {
            id: 28,
            question: "How do you handle monorepo with Git?",
            answer: `## Monorepo with Git

**Structure:**
\`\`\`
monorepo/
├── packages/
│   ├── app/
│   │   ├── package.json
│   │   └── src/
│   ├── api/
│   │   ├── package.json
│   │   └── src/
│   └── shared/
│       ├── package.json
│       └── src/
├── package.json
└── turbo.json
\`\`\`

**Selective Operations:**
\`\`\`bash
# Run tests only for changed packages
npx turbo run test --filter='...[origin/main]'

# Git-based filtering
CHANGED=$(git diff --name-only origin/main HEAD | cut -d'/' -f2 | sort -u)
for pkg in $CHANGED; do
    npm test --workspace=$pkg
done
\`\`\`

**Sparse Checkout:**
\`\`\`bash
# Clone only needed packages
git clone --sparse --filter=blob:none url
cd repo
git sparse-checkout set packages/app packages/shared
\`\`\`

**CODEOWNERS:**
\`\`\`
# .github/CODEOWNERS
packages/app/     @frontend-team
packages/api/     @backend-team
packages/shared/  @platform-team
*.md              @docs-team
\`\`\`

**CI Optimization:**
\`\`\`yaml
jobs:
    changes:
        runs-on: ubuntu-latest
        outputs:
            app: \${{ steps.filter.outputs.app }}
            api: \${{ steps.filter.outputs.api }}
        steps:
            - uses: dorny/paths-filter@v2
              id: filter
              with:
                  filters: |
                      app: 'packages/app/**'
                      api: 'packages/api/**'
    
    test-app:
        needs: changes
        if: needs.changes.outputs.app == 'true'
        runs-on: ubuntu-latest
        steps:
            - run: npm test -w app
\`\`\`

**Tools:**
- Turborepo, Nx: Build caching, task orchestration
- Lerna: Versioning, publishing
- Changesets: Version management`
        },
        {
            id: 29,
            question: "How do you implement Git-based deployments?",
            answer: `## Git-Based Deployments

**GitOps with ArgoCD:**
\`\`\`yaml
# k8s/application.yaml
apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
    name: my-app
spec:
    project: default
    source:
        repoURL: https://github.com/org/config-repo
        targetRevision: HEAD
        path: environments/production
    destination:
        server: https://kubernetes.default.svc
        namespace: production
    syncPolicy:
        automated:
            prune: true
            selfHeal: true
\`\`\`

**Git Push Deploy (Heroku-style):**
\`\`\`bash
# Add deployment remote
git remote add production git@deploy.example.com:app.git

# Deploy
git push production main

# Server-side hook
#!/bin/bash
# hooks/post-receive
while read oldrev newrev ref; do
    git --work-tree=/var/www/app checkout -f
    cd /var/www/app
    npm ci --production
    pm2 restart app
done
\`\`\`

**Branch-Based Environments:**
\`\`\`yaml
# GitHub Actions
on:
    push:
        branches:
            - main
            - staging
            - 'release/*'

jobs:
    deploy:
        runs-on: ubuntu-latest
        steps:
            - name: Set environment
              run: |
                  if [[ $GITHUB_REF == refs/heads/main ]]; then
                      echo "ENV=production" >> $GITHUB_ENV
                  elif [[ $GITHUB_REF == refs/heads/staging ]]; then
                      echo "ENV=staging" >> $GITHUB_ENV
                  fi
            
            - name: Deploy
              run: ./deploy.sh \${{ env.ENV }}
\`\`\`

**Tag-Based Releases:**
\`\`\`yaml
on:
    push:
        tags:
            - 'v*'

jobs:
    release:
        steps:
            - name: Get version
              run: echo "VERSION=\${GITHUB_REF#refs/tags/}" >> $GITHUB_ENV
            
            - name: Build and push
              run: |
                  docker build -t app:\$VERSION .
                  docker push app:\$VERSION
\`\`\``
        },
        {
            id: 30,
            question: "How do you audit and secure Git repositories?",
            answer: `## Git Security & Auditing

**Secret Scanning:**
\`\`\`bash
# git-secrets (AWS)
git secrets --install
git secrets --register-aws
git secrets --scan

# Gitleaks
gitleaks detect --source . --verbose

# TruffleHog
trufflehog git file://. --since-commit HEAD~50
\`\`\`

**Pre-commit Prevention:**
\`\`\`yaml
# .pre-commit-config.yaml
repos:
    - repo: https://github.com/gitleaks/gitleaks
      rev: v8.18.0
      hooks:
          - id: gitleaks
    
    - repo: https://github.com/pre-commit/pre-commit-hooks
      rev: v4.5.0
      hooks:
          - id: detect-private-key
          - id: detect-aws-credentials
\`\`\`

**Remove Secrets from History:**
\`\`\`bash
# BFG Repo Cleaner
bfg --replace-text secrets.txt repo.git

# git-filter-repo
git filter-repo --replace-text replacements.txt
# replacements.txt:
# SECRET_KEY==>REDACTED

# Force all users to pull fresh
git push --force --all
\`\`\`

**Audit Log:**
\`\`\`bash
# GitHub Audit Log API
curl -H "Authorization: token TOKEN" \\
    "https://api.github.com/orgs/ORG/audit-log?phrase=action:repo.destroy"

# Git commit signing audit
git log --show-signature --oneline | grep -E "^[a-f0-9]+ [GU]"
\`\`\`

**Access Control:**
\`\`\`yaml
# Branch protection rules
- Require signed commits
- Require status checks
- Require code review
- Dismiss stale reviews
- Restrict push access
- Require linear history
\`\`\`

**Security Best Practices:**
- Use SSH keys, not passwords
- Enable 2FA
- Rotate deploy keys
- Use fine-grained PATs
- Regular access reviews
- Protected branches
- CODEOWNERS enforcement`
        }
    ]
};

module.exports = gitQuestions;
