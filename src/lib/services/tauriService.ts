import { invoke } from '@tauri-apps/api/core';
import { openPath } from '@tauri-apps/plugin-opener';
import { uiStore } from '$lib/stores/uiStore';

export async function launchGame(path: string) {
  if (!path) {
    throw new Error('No executable path was provided for this game.');
  }

  try {
    uiStore.setGameRunning(true);
    await invoke('launch_game', { path });
  } catch (err) {
    uiStore.setGameRunning(false);
    console.error('Failed to launch game:', err);
    throw err instanceof Error ? err : new Error(String(err));
  }
}

export function setGameRunning(isRunning: boolean) {
  uiStore.setGameRunning(isRunning);
}

function getFolderPath(path: string) {
  const normalized = path.replace(/\//g, '\\');
  const index = normalized.lastIndexOf('\\');
  return index > 0 ? normalized.slice(0, index) : normalized;
}

export async function openGameFolder(path?: string) {
  if (!path) {
    throw new Error('No game path is available.');
  }

  await openPath(getFolderPath(path));
}

export async function openSaveFolder(path?: string) {
  if (!path) {
    throw new Error('No save path is configured for this game.');
  }

  await openPath(path);
}
