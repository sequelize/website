# sequelize.org

Sequelize's documentation website

This website is built using [Docusaurus 2](https://docusaurus.io/).

### Installation

```bash
# install local dependencies using yarn
yarn

# download the sequelize repository (used for including tested code snippets & generating jsdoc)
yarn sync
```

### Local Development

```bash
yarn start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

### Code examples

The documentation of Sequelize 7 can show examples from the [main repository](https://github.com/sequelize/sequelize/tree/main/packages/core/test/types/typescript-docs), where CI type-checks them.
Add an empty code block with the name of the file and the example:

````md
```ts transaction#lock-update +imports

```
````

- `+imports` also shows the `@sequelize/*` imports that the example uses.
- `define#`, without the name of an example, shows the whole file.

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
