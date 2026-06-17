FROM node:22-alpine

# Install pnpm
RUN corepack enable && corepack prepare pnpm@11.5.1 --activate

# Set working directory
WORKDIR /app

# Copy workspace config files first for better caching
COPY pnpm-workspace.yaml pnpm-lock.yaml package.json tsconfig.json shim.d.ts tsdown.config.ts ./
COPY patches/ patches/

# Copy all source directories needed for install & build
COPY packages/ packages/
COPY demo/ demo/
COPY assets/ assets/

# Install dependencies
RUN pnpm install --frozen-lockfile

# Build only the core packages needed to run the demo (skip vscode extension)
RUN pnpm -r --filter="./packages/slidev" --filter="./packages/parser" --filter="./packages/types" --parallel run build

# Install extra Slidev themes used by slides (hoisted to /app/node_modules so the
# demo/starter volume mount at runtime doesn't shadow them)
RUN pnpm add -w \
    @slidev/theme-bricks \
    slidev-theme-field-manual \
    slidev-theme-the-unnamed \
    slidev-theme-nord \
    slidev-theme-neversink \
    slidev-theme-dracula

# Expose Slidev dev server port
EXPOSE 3030

# Run the deck router (switches decks via URL — no rebuild needed)
COPY deck-router.mjs /app/deck-router.mjs
CMD ["node", "deck-router.mjs"]