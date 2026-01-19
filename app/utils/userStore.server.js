// app/utils/userStore.server.js

if (!globalThis.__users__) {
  globalThis.__users__ = [];
}

export const users = globalThis.__users__;
