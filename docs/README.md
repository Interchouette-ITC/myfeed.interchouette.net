# MyFeed local theme demo

This folder runs the published `interchouette/serenade-myfeed` image with its
own database and a small editable theme. No Serenade source checkout is needed.

## Run it

```sh
docker compose up -d
```

To update the app image later:

```sh
docker compose pull
docker compose up -d
```

Open <http://127.0.0.1:8081/>. The new database is seeded with the same two
starter posts ("Hello World" and "Meet Serenade"); the existing repository
database is not used or changed.

The local admin page is <http://127.0.0.1:8081/wsZ8V85LdZzW>. Its demo token
is `myfeed-local-admin`. This default is only for local testing. The path is
configured by `MYFEED_ADMIN_PATH` in Compose; changing it requires recreating
the container. A different path is not a substitute for a strong admin token.

## Change the theme

Edit [`../theme.css`](../theme.css), then refresh the page. The stylesheet is
mounted into the container and served without caching, so CSS edits do not need
a rebuild or container restart. The file contains the color and layout
overrides for this example.

The header uses [`../header.webp`](../header.webp), an optimized copy of
[`../header.png`](../header.png). Replace the WebP file to change the image;
refresh the page to see it. The app preloads the image when present at startup;
image caches are revalidated on refresh. Theme images are publicly accessible.

Edit [`../footer.html`](../footer.html) to change the footer. This trusted HTML
is loaded at startup, so restart the container to apply changes. It also loads
[`../decor.js`](../decor.js), which adds the Interchouette header link and shows
floating background decorations; click the background to reshuffle them.
Remove the script tag to disable both. The animation uses
[`../rangular-logo.png`](../rangular-logo.png) from Rangular. Remove the
`MYFEED_FOOTER_FILE` setting to use MyFeed's default footer.
The browser icon is [`../favicon.ico`](../favicon.ico), alongside the theme
stylesheet. Restart the container if adding or removing the icon file.

## Data and stopping

Posts and uploads are kept in the Compose-managed `myfeed-data` volume and
survive normal container restarts and `docker compose down`. Stop the demo with:

```sh
docker compose down
```

This leaves the volume intact. `docker compose down -v` deletes it and is not
needed.

## Later deployment

This is a local demonstration, not a published deployment. A public host needs
the published app image and the theme files, persistent writable storage,
strong unique admin and CSRF secrets, HTTPS, and a deployment-specific host/port
configuration. Compose's local theme mount and named volume are not automatically
available on Render. Render's free web services cannot use persistent disks and
lose local SQLite data on restart, redeploy, or spin-down; a paid service with a
persistent disk is needed to keep this SQLite database.
Do not use the local demo token or local data directory on a public service.
