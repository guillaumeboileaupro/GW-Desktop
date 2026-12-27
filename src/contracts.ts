// SPDX-License-Identifier: GPL-3.0-only
export interface PluginManifest {
  id: string;
  apiVersion: 1;
  displayName: string;
  capabilities: string[];
}

export function validatePluginManifest(input: unknown): PluginManifest {
  if (typeof input !== "object" || input === null || Array.isArray(input)) {
    throw new TypeError("Plugin manifest must be an object");
  }
  const value = input as Record<string, unknown>;
  if (typeof value.id !== "string" || !/^[a-z][a-z0-9._-]+$/.test(value.id)) {
    throw new TypeError("Plugin identifier is invalid");
  }
  if (value.apiVersion !== 1 || typeof value.displayName !== "string" || !value.displayName.trim()) {
    throw new TypeError("Plugin API version or display name is invalid");
  }
  const capabilities = value.capabilities;
  if (!Array.isArray(capabilities) || capabilities.some(item => typeof item !== "string" || !item.trim())) {
    throw new TypeError("Plugin capabilities must contain nonempty strings");
  }
  if (new Set(capabilities).size !== capabilities.length) {
    throw new TypeError("Plugin capabilities must be unique");
  }
  return { id: value.id, apiVersion: 1, displayName: value.displayName, capabilities: [...capabilities] };
}
