# GitHub and deployment workflow

This project uses two GitHub repositories. The Refresh Church repository is a fork of Garrett's repository, and Vercel deploys from the Refresh Church fork.

| Purpose | Repository |
| --- | --- |
| Primary development | [garrett-adamss/refresh_church](https://github.com/garrett-adamss/refresh_church) |
| Deployment source | [refreshchurch/refresh_church](https://github.com/refreshchurch/refresh_church) |

The local checkout normally has `origin` set to the primary repository. Pushing there alone does not update the church fork; the fork must also be updated before Vercel sees those changes.

## Production

1. Commit and push changes to `main` in the primary repository.
2. In the Refresh Church GitHub account, sync the fork's `main` with `garrett-adamss/refresh_church`'s `main`.
3. Vercel builds and deploys the updated church `main` to production. Recent syncs have created merge commits in the fork, and Vercel deployed those merge commits.
4. Check the deployment status in the [Vercel project](https://vercel.com/garrett-refreshchurs-projects/refresh-church). The production domains include [refresh.church](https://refresh.church) and [www.refresh.church](https://www.refresh.church).

The fork's `main` can therefore have a different commit ID and additional merge commits even when it includes the latest primary `main` changes.

## Branch previews

1. Create a branch in the primary repository and push the changes to it.
2. In the Refresh Church fork, create a branch based on the corresponding primary branch. Update the church branch when additional changes need to be included.
3. Vercel creates a preview deployment from the church branch. Check its status and URL in the Vercel project.
4. When the work is ready for production, get it into the primary `main`, then sync the church fork's `main` as described above.

The `youth-rebrand` and `refresh-grant` branches have produced Vercel previews. Preview deployments and individual production deployment URLs are protected by Vercel Authentication.

## Vercel project

- Project: `refresh-church` in `garrett-refreshchurs-projects`.
- Framework: Next.js; configured Node.js version: 24.x.
- Recent deployment records identify `refreshchurch/refresh_church` as their GitHub source, with church `main` deployments targeting production and other branches producing previews.
- The complete Git trigger settings were not exposed during the November 10, 2026 inspection; the behavior described here is supported by the observed deployment history.
