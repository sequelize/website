# sequelize.org

Sequelize's documentation website

This website is built using [Docusaurus 2](https://docusaurus.io/).

### Installation

```bash
# install local dependencies using yarn
yarn

# download the sequelize repository (used for the documentation of Sequelize 7 & generating jsdoc)
yarn sync
```

### Local Development

```bash
yarn start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

### Documentation

- The documentation of Sequelize 7 is in the [`docs` folder of the main repository](https://github.com/sequelize/sequelize/tree/main/docs). `yarn sync` downloads it to `.sequelize/v7/docs`.
- The documentation of Sequelize 6 is in `versioned_docs/version-6.x.x`.

### Build

```bash
yarn build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

### Deployment

Using SSH:

```bash
USE_SSH=true yarn deploy
```

Not using SSH:

```bash
GIT_USER=<Your GitHub username> yarn deploy
```

If you are using GitHub pages for hosting, this command is a convenient way to build the website and push to the `gh-pages` branch.
