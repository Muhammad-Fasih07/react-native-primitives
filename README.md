# Custom UI

A clean, reusable React Native UI component library built with TypeScript. It provides a centralized theme system (colors, spacing, radius) and components that consume only theme tokens—no hardcoded styles. Designed for long-term personal reuse and open-source contribution.

## Features

- **TypeScript-first** – Full type safety and editor support
- **Theme-driven** – All styling via a single theme (colors, spacing, radius)
- **Modern React Native** – Uses `Pressable` for touchable components
- **Minimal & extensible** – Placeholder components ready for implementation

## Installation

```bash
npm install custom-ui
# or
yarn add custom-ui
# or
pnpm add custom-ui
```

**Peer dependencies:** `react` and `react-native` (see `package.json` for supported versions).

## Usage

### Theme

Provide the default theme (or your own) so components can resolve styles:

```tsx
import { defaultTheme } from 'custom-ui';

// Use defaultTheme or pass a custom theme to your app/context.
// Components will read colors, spacing, and radius from theme only.
```

### Button

```tsx
import { Button } from 'custom-ui';

<Button
  title="Submit"
  variant="primary"
  onPress={() => {}}
  accessibilityLabel="Submit form"
/>
```

### Input

```tsx
import { Input } from 'custom-ui';

<Input
  value={value}
  placeholder="Enter text"
  onChangeText={setValue}
  accessibilityLabel="Text input"
/>
```

## Project structure

```
src/
├── button/       # Button component (Pressable-based)
│   ├── Button.tsx
│   ├── types.ts
│   └── index.ts
├── input/        # Input component
│   ├── Input.tsx
│   ├── types.ts
│   └── index.ts
├── theme/        # Centralized theme tokens
│   ├── tokens.ts
│   ├── types.ts
│   └── index.ts
└── index.ts      # Library entry point
```

## Development

```bash
npm install
npm run typecheck
npm run build
```

## Contributing

Contributions are welcome. Please open an issue or pull request on GitHub. Keep components theme-only (no hardcoded colors, spacing, or radius) and use `Pressable` for touchable elements where appropriate.

## License

MIT
