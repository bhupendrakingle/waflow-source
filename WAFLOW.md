# WaFlow by Transformics

WaFlow is Transformics Marketing's branded build of
[Whatomate](https://github.com/shridarpatil/whatomate), an open-source WhatsApp
Business platform licensed under the GNU AGPL-3.0. The original copyright and
licence notices are kept unchanged (see `LICENSE`).

## Licence duties (AGPL-3.0)

- Keep `LICENSE` and the upstream copyright notices.
- Anyone who uses WaFlow over the web must be able to get the source code of
  the exact version they are using. This repository stays private; its `main`
  branch is copied to the public repository
  [bhupendrakingle/waflow-source](https://github.com/bhupendrakingle/waflow-source).
  The login page's "Source code" link points there by default.
- **Refresh the public copy before every server update**, so it matches what
  clients use: `git push https://github.com/bhupendrakingle/waflow-source main:main`
  (or ask Claude in the WaFlow project to do it).
- Keep client secrets, client configs and deployment notes out of this
  repository: everything on `main` becomes public.
- Changes made here stay under AGPL-3.0.

## Branding settings (`config.toml`, `[app]` section)

| Setting       | What it changes                                   | Default             |
|---------------|---------------------------------------------------|---------------------|
| `name`        | Browser tab title, mobile top bar, login heading  | `WaFlow`            |
| `tagline`     | Line under the login heading                      | `Conversations that convert` (WaFlow only) |
| `logo_url`    | Logo on the login page                            | WaFlow / by Transformics logo (WaFlow only) |
| `favicon_url` | Browser tab icon                                  | bundled WaFlow icon |
| `description` | Search/preview description of the page            | `<name> - WhatsApp Business Platform` |
| `vendor_name`, `vendor_url`, `vendor_logo_url`, `vendor_logo_dark_url` | "by Transformics" logo badge at the bottom of the sidebar and on the login page | Transformics (WaFlow only) |
| `source_url`  | "Source code" link on the login page (AGPL)       | public WaFlow source |

Leave `name`, `tagline` and `logo_url` empty for the full WaFlow brand. When
`name` is set to a client's brand, the WaFlow tagline and logo are dropped and
only what that install configures is shown, so one image can serve several
white-label installs, each with its own `config.toml`.

## Switching the live server to WaFlow (for the developer)

Do this in a quiet hour. Downtime is about one minute; WhatsApp numbers,
chatbot flows, contacts and chat history are not touched.

1. **Back up first.** Run the nightly `pg_dump` by hand and confirm the file
   exists in `/opt/backups`.
2. **Log in to the image registry** (the image is private while this repo is
   private). Create a GitHub personal access token with `read:packages`, then:
   `echo <TOKEN> | docker login ghcr.io -u bhupendrakingle --password-stdin`
3. **Edit `/opt/whatomate/docker-compose.yml`**, app service:
   `image: ghcr.io/bhupendrakingle/waflow:<commit-sha>` (keep the
   `127.0.0.1:8080:8080` port binding). Note the old image line for rollback.
4. **Edit `/opt/whatomate/config.toml`**, `[app]` section: add the settings
   above. For WaFlow itself nothing needs setting, but the existing
   `name = "Whatomate"` line must be removed or emptied: the WaFlow logo,
   favicon, name, tagline and source link are all built in.
5. **Restart:** `cd /opt/whatomate && docker compose pull app && docker compose up -d`
6. **Check:** `docker compose ps` shows all containers running; the login page
   at https://wa.transformics.co.in shows WaFlow; send a test WhatsApp message
   to each client number and confirm the bot replies.
7. **Rollback if needed:** put the old `image:` line back and run
   `docker compose up -d`.

## Taking upstream updates

```
git remote add upstream https://github.com/shridarpatil/whatomate
git fetch upstream && git merge upstream/main
```

Branding lives in config, so merges rarely conflict.
