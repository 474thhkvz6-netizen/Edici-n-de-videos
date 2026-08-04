# Remotion video

<p align="center">
  <a href="https://github.com/remotion-dev/logo">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://github.com/remotion-dev/logo/raw/main/animated-logo-banner-dark.apng">
      <img alt="Animated Remotion Logo" src="https://github.com/remotion-dev/logo/raw/main/animated-logo-banner-light.gif">
    </picture>
  </a>
</p>

Welcome to your Remotion project!

## Commands

**Install Dependencies**

```console
npm i
```

**Start Preview**

```console
npm run dev
```

**Render video**

```console
npx remotion render
```

**Upgrade Remotion**

```console
npx remotion upgrade
```

## Environment setup

This project uses [Remotion](https://www.remotion.dev) to generate video programmatically, plus FFmpeg for encoding.

- **FFmpeg**: installed system-wide (`apt-get install ffmpeg`). Check with `ffmpeg -version`.
- **Remotion**: installed as an npm dependency (see `package.json`). Check with `npx remotion versions`.
- **Headless browser**: Remotion renders frames with a headless Chrome. If your network blocks downloading Remotion's bundled Chrome Headless Shell, `remotion.config.ts` automatically reuses a Playwright-provisioned headless shell if one is found on disk (used in sandboxed/CI environments). On a normal machine with unrestricted internet access, Remotion downloads its own Chrome Headless Shell automatically on first render and this fallback is a no-op.

## Docs

Get started with Remotion by reading the [fundamentals page](https://www.remotion.dev/docs/the-fundamentals).

## Help

We provide help on our [Discord server](https://discord.gg/6VzzNDwUwV).

## Issues

Found an issue with Remotion? [File an issue here](https://github.com/remotion-dev/remotion/issues/new).

## License

Note that for some entities a company license is needed. [Read the terms here](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md).
