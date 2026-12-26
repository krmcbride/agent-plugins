---
name: git-workflows
description: >-
  Commit completed work, rewrite history, publish branches, or plan, inspect, publish, and update GitHub pull requests and stacked reviews using gh stack.
---

# Git Workflows

Keep local Git work provider-neutral. Load provider or stack guidance only when that workflow is selected by the user or repository.

## Scope and authorization

Inspection, explanation, and planning are read-only. Commit your own work without asking once a coherent unit is complete and its checks pass, unless the user asked to keep changes uncommitted. Commit only the paths and hunks you changed, and leave the user's staged and unstaged work alone. You may amend, squash, reorder, or drop commits you created in this session that have not been pushed. Any other rewrite, and all publishing, needs the user's authorization; committing does not provide it. Reuse authorization already given in the current conversation for the same action and target without asking again. A composed request can authorize several operations; identify which it actually covers.

Choose the branch by who the work is for. In the user's own repositories and personal forks, committing directly to the default branch is acceptable when the history shows that practice or the user asks for it. Work destined for a shared repository always uses a feature branch and a pull or merge request, so create one before committing if you are on its default branch.

For a rewrite that needs authorization, establish the exact commits or branch range, explain which IDs will change, and preserve a recovery path. Authorization for one rewrite does not cover later amendments or rebases.

Remote writes must be within the authorized publication scope. Do not infer permission to force-push, merge, reply to feedback, submit a review, or resolve threads from permission to push or open a pull request. Leave merging to the user unless explicitly requested and permitted by the host.

For publication, use the host's approved provider workflow, such as one backed by `gh`. Publish only the selected non-default feature branch or explicitly selected branch set; publishing to the default branch requires explicit authorization for that exact action. If policy or credentials block publication, complete independently authorized local work and report the blocker. Do not bypass it with another credential, remote, or transport.

Read local branch names from Git immediately before publishing. Tools may rename a branch after the current context recorded it, and the current name governs. For ordinary single-branch publication, push the intended commit to an explicit remote ref, such as `git push <remote> HEAD:refs/heads/<feature-branch>`, and select explicit source and target branches when creating a pull or merge request. For a multi-branch workflow, follow its selected guidance and verify every affected branch and request; do not rely on local upstream tracking.

Create a branch from a remote-tracking branch with `git switch --no-track -c <branch> <remote>/<base>`; publication does not need upstream tracking. Sandboxes may keep repository Git configuration and hooks read-only. When a Git or provider command fails writing them, report the command and error and let the user run it rather than working around the refusal.

## Create a commit

Choose one coherent unit from the intended diff and current staging. Stage explicit paths or hunks; preserve unrelated work, including existing staging. Inspect the complete staged diff before committing.

Run relevant project checks, reusing still-applicable results for this change. Draft the message as described below. Use `-m` only for a subject-only message. For a message with a body, write it to a temporary file, wrap the body by hand or with `fmt -w 72` on the body alone, and commit with `-F`. Never pass a body with `-m`: git stores the message exactly as given, so the body stays unwrapped. Create a new commit rather than amending an existing one, unless the change belongs in a commit you created in this session and have not pushed.

Verify the resulting commit's diff and message and the remaining index and worktree. Report the commit and any intentionally uncommitted work. If creation fails, preserve the index and worktree for recovery.

### Write the message

Follow the project's established style. Otherwise use Conventional Commits (`type(scope): description`) when semantic categories serve release tooling, or a subsystem subject (`area[/subarea]: description`) when ownership is more useful, as in infrastructure and dotfiles repositories.

Style governs how a message is written, not who it credits. Add a trailer that names an author, co-author, signer, reviewer, or agent only when the user asks for it, the harness supplies the line, or the project's contribution rules require it of every commit, never because earlier commits carry one.

Use an imperative subject, lowercase after the colon, without a final period; aim for about 72 characters. Choose a stable subsystem rather than a filename.

Scale the body to the change: omit it for a self-explanatory subject, otherwise explain motivation, behavior, and consequences in one sentence or a few short paragraphs. Wrap body lines at 72 characters; this wrap applies to commit messages only, not to pull or merge request text. Avoid repeating the diff.

Describe the exact change represented by each commit. For a series, derive each message from that commit's own diff, without describing later phases or combining distinct commits into an aggregate explanation.

## Load pull request guidance

For a GitHub pull request, read [GitHub pull requests](references/github-pull-requests.md). Also read [stacked pull requests](references/github-stacked-prs.md) for a gh stack chain.

## Verify and stop at the authorized boundary

Inspect the complete intended diff and preserve unrelated user work. Ask only when the file, commit, or remote boundary cannot be resolved from the request and evidence. Verify the resulting commit or remote state before reporting success. After partial failure, inspect what succeeded before retrying; do not discard work or rewrite additional history as a shortcut.
