---
title: Logger
sidebar_class_name: update
---

This module provides a centralized, configurable logging system with multiple severity levels. The log level can be controlled at runtime to filter output and optionally disable console output entirely.

## Configuration

Configure the logger using `configureLogger()`. Settings are applied globally.

```typescript
import { configureLogger, LogLevel } from '@sinequa/atomic';

configureLogger({
  level: LogLevel.DEBUG,
  enableConsoleOutput: true
});
```

### Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `level` | `LogLevel` | `LogLevel.INFO` | Minimum severity level to output |
| `enableConsoleOutput` | `boolean` | `true` | Whether to write messages to the browser console |

## Log Levels

```typescript
enum LogLevel {
  DEBUG = 0,  // Fine-grained debug information
  INFO  = 1,  // General application flow
  WARN  = 2,  // Potential issues or unexpected states
  ERROR = 3,  // Errors that may affect normal operation
  NONE  = 4,  // Disables all logging
}
```

## Functions

| Function | Description |
|----------|-------------|
| `configureLogger(config)` | Merge a partial config into the logger settings |
| `debug(message, data?)` | Log at `DEBUG` level |
| `info(message, data?)` | Log at `INFO` level |
| `warn(message, data?)` | Log at `WARN` level |
| `error(message, error?)` | Log at `ERROR` level |

**Example**

```typescript title="logger.ts"
import { debug, info, warn, error, configureLogger, LogLevel } from '@sinequa/atomic';

configureLogger({ level: LogLevel.DEBUG });

info('User logged in successfully.');
// [INFO] User logged in successfully.

debug('Processing user data.', { userId: 123, role: 'admin' });
// [DEBUG] Processing user data. { userId: 123, role: 'admin' }

warn('API request timed out. Retrying...');
// [WARN] API request timed out. Retrying...

try {
  throw new Error('Database connection failed');
} catch (e) {
  error('Unexpected error during database operation.', e);
  // [ERROR] Unexpected error during database operation. Error: Database connection failed
}

// Filter to WARN and above only
configureLogger({ level: LogLevel.WARN });
info('This will NOT be logged.');
warn('This WILL be logged.');

// Disable console output
configureLogger({ enableConsoleOutput: false });
```

## Entries link to the code that logged them

The console shows the file and line of **your** call, not of the library's logger. That is why
`debug` / `info` / `warn` / `error` are bound `console` methods repointed by `configureLogger()`,
rather than functions wrapping them: the browser attributes an entry to the frame that called
`console.*`, so a wrapper would make every line of every application link to `logger.ts`.

Two consequences follow from that design.

:::caution A wrapper installed later is bypassed
The `console` method is captured when the binding is built, so anything replacing `console.*`
afterwards — a test spy, an error-reporting SDK, a log shipper — never sees these entries. Install it
**before** importing `@sinequa/atomic`, or call `configureLogger({})` after installing it to rebuild
the bindings against it.

```typescript
vi.spyOn(console, "error");
configureLogger({}); // rebuilds the bindings, so the spy is now in the path
```
:::

:::note They are live bindings, not functions
`import { debug }` follows a later `configureLogger()`. Capturing the value first — `const { debug } =
await import('@sinequa/atomic')` — freezes the level it was configured with.
:::

The level prefix is passed as its own argument (`console.error("[ERROR]", message, data)`) rather than
concatenated into the message. The console renders them space-separated, so the output reads as shown
above — but a `%c` or `%s` directive inside `message` is **not** interpreted, since `message` is no
longer the first argument.

## LoggerConfig Schema

```typescript
interface LoggerConfig {
  level: LogLevel;
  enableConsoleOutput: boolean;
}
```
