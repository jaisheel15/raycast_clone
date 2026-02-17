import { invoke } from "@tauri-apps/api/core";

export const COMMANDS = [
  { title: "vivaldi", run: () => invoke("run_cmd", { cmd: "vivaldi" }) },
  { title: "Terminal", run: () => invoke("run_cmd", { cmd: "kitty" }) },
  { title: "Files", run: () => invoke("run_cmd", { cmd: "dolphin" }) }
];
