# azure-vibe-sample-app-template

Starting point for any application deployed on the vibe platform. Fork
or use as a GitHub template repo, replace the sample app with your own,
and you get zero-downtime deploys to Azure App Service for free.

> Part of a three-repo platform. See [platform overview](#how-this-fits-into-the-platform) below.

## What's in here

| File | Purpose |
|---|---|
| `src/index.js` | Sample Express app — **replace with your own app** |
| `Dockerfile` | Sample Node.js Dockerfile — **replace with the right one for your stack** |
| `apps.json` | Your app's deployment config: port, env vars, secret mappings |
| `azure-pipelines.yml` | Points at the shared deploy pipeline — **you shouldn't need to edit the logic, only the parameters** |

## Getting started

1. **Use this repo as a template** (or fork it) and rename it to your
   app's name. **The repo name becomes the Azure Web App name** — the
   pipeline derives it automatically from `Build.Repository.Name`. It
   must exactly match the `webAppName` used when provisioning (see
   `azure-vibe-app-provisioning`).

2. **Replace the app.** Delete the sample Express app in `src/` and
   `Dockerfile`, and drop in your own. Your Dockerfile must:
   - `EXPOSE` the same port declared in `apps.json`
   - Respond with HTTP 200 on `/` (used for health checks — override
     via the app's own routing if you need a dedicated health endpoint)

3. **Configure `apps.json`**:
   ```json
   {
     "port": 3000,
     "envVars": {
       "NODE_ENV": "production"
     },
     "secretMappings": {
       "DB_CONNECTION": "DB-CONNECTION"
     }
   }
   ```
   - `port` — the port your container listens on
   - `envVars` — plain, non-secret environment variables injected at deploy time
   - `secretMappings` — maps an env var name your code reads (left) to
     a secret name in Key Vault (right). The pipeline fails fast if a
     mapped secret doesn't exist in the vault, so add it there first.

4. **Update `azure-pipelines.yml`** — only the `resources.repositories`
   block needs a one-time edit, pointing at your fork of
   `azure-vibe-pipeline-template`:
   ```yaml
   resources:
     repositories:
     - repository: pipeline-templates
       type: github
       name: venkatanaveenrk/azure-vibe-pipeline-template
       ref: refs/heads/main
       endpoint: 'github-connection'
   ```
   Don't add deploy logic here — that all lives centrally in
   `azure-vibe-pipeline-template`, so every app benefits from fixes/improvements
   without editing app repos individually.

5. **Provision the infrastructure first.** Before this pipeline can
   deploy, the Web App + staging slot must exist — see
   [`azure-vibe-app-provisioning`](../azure-vibe-app-provisioning). The deploy pipeline
   checks for this and fails with a clear message if it's missing.

6. **Push to `main`.** The pipeline builds your image, deploys to a
   staging slot, health-checks it, then swaps it into production with
   zero downtime.

   > **First run only:** Azure DevOps will likely block the run with
   > *"This pipeline needs permission to access resources before this
   > run can continue"* — it's asking permission to use the
   > `pipeline-templates` repository (and possibly the `staging`/
   > `production` environments or the service connection). Open the
   > run and click **Permit**. This is a one-time approval per
   > resource, not an error — later pushes won't ask again.

## Optional per-app overrides

Uncomment and adjust in `azure-pipelines.yml` if needed:

```yaml
extends:
  template: templates/deploy-app.yml@pipeline-templates
  parameters:
    stagingHealthCheckTimeout: 120     # for slow-starting apps
    stagingHealthCheckMaxAttempts: 15
    enableSecurityScan: true
```

## How this fits into the platform

1. **[azure-vibe-app-provisioning](../azure-vibe-app-provisioning)** — creates the Azure infrastructure for a new app. Run once per app.
2. **[azure-vibe-pipeline-template](../azure-vibe-pipeline-template)** — the shared CI/CD logic. Updated once, used by every app.
3. **azure-vibe-sample-app-template** (this repo) — what you fork to build your app.

## License

MIT — see [LICENSE](./LICENSE).
