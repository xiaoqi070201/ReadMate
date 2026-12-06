/**
 * 极简 chrome 扩展类型声明。
 * 只声明本项目用到的 API，避免引入 @types/chrome 依赖。
 */

interface ChromeStorageArea {
  get(keys: string | string[] | null, callback: (items: Record<string, unknown>) => void): void;
  set(items: Record<string, unknown>, callback?: () => void): void;
}

interface ChromeStorageChange {
  oldValue?: unknown;
  newValue?: unknown;
}

interface ChromeStorage {
  local: ChromeStorageArea;
  onChanged: {
    addListener(callback: (changes: Record<string, ChromeStorageChange>, areaName: string) => void): void;
  };
}

interface ChromeRuntime {
  readonly id: string | undefined;
  readonly lastError: { message?: string } | undefined;
  sendMessage(message: unknown, callback?: (response: unknown) => void): void;
  onMessage: {
    addListener(
      callback: (message: unknown, sender: unknown, sendResponse: (response?: unknown) => void) => void | boolean,
    ): void;
  };
}

interface ChromeTabs {
  query(
    info: { active?: boolean; currentWindow?: boolean },
    callback: (tabs: { id?: number; url?: string }[]) => void,
  ): void;
  sendMessage(tabId: number, message: unknown, callback?: (response: unknown) => void): void;
}

interface ChromeAction {
  onClicked: { addListener(callback: (tab: { id?: number }) => void): void };
}

interface ChromeScripting {
  executeScript(details: { target: { tabId: number; allFrames?: boolean }; files?: string[] }): Promise<unknown>;
}

declare namespace chrome {
  const storage: ChromeStorage;
  const runtime: ChromeRuntime;
  const tabs: ChromeTabs;
  const action: ChromeAction;
  const scripting: ChromeScripting;
}
