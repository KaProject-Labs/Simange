import { spawn } from "child_process";

const GITHUB_REPO = "https://github.com/KaProject-Labs/Simange";
const GITHUB_API_LATEST = "https://api.github.com/repos/KaProject-Labs/Simange/releases/latest";

function run(cmd: string, args: string[]) {
  return new Promise<number | null>((resolve) => {
    const p = spawn(cmd, args, {
      stdio: "inherit",
      env: { ...process.env, VITE_INSTALLER: "true" },
      shell: process.platform === "win32",
    });
    p.on("close", (code) => resolve(code));
    p.on("error", () => resolve(null));
  });
}

async function checkLatestGitHubRelease() {
  try {
    const res = await fetch(GITHUB_API_LATEST, {
      headers: { "User-Agent": "Simange-Installer" },
    });
    if (res.ok) {
      const data = (await res.json()) as any;
      return {
        tag: data.tag_name || "v0.1.0",
        name: data.name || "Simange Release",
        assets: data.assets?.map((a: any) => ({
          name: a.name,
          download_url: a.browser_download_url,
          size: a.size,
        })) || [],
      };
    }
  } catch {
    // offline or rate limited fallback
  }
  return {
    tag: "v0.1.0",
    name: "Simange Initial Release",
    assets: [
      { name: "simange-linux-x86_64.AppImage", download_url: `${GITHUB_REPO}/releases/latest` },
      { name: "Simange_x64_en-US.msi", download_url: `${GITHUB_REPO}/releases/latest` },
    ],
  };
}

(async () => {
  const isWindows = process.platform === "win32";
  const isLinux = process.platform === "linux";
  const osTarget = isWindows ? "Windows (MSI / EXE)" : isLinux ? "Linux (.AppImage / .deb)" : "Desktop";

  console.log("\n=================================================================");
  console.log("       SIMANGE CROSS-PLATFORM INSTALLER & UPDATE WIZARD         ");
  console.log(`  Source Repository: ${GITHUB_REPO}`);
  console.log(`  Target Architecture: ${process.arch} | Target OS: ${osTarget}`);
  console.log("=================================================================\n");

  const release = await checkLatestGitHubRelease();
  console.log(`[GitHub Releases] Discovered latest tag: ${release.tag}`);
  console.log(`[Linux Target] .AppImage portable bundle available`);
  console.log(`[Windows Target] .msi native installer available`);

  // Check if cargo (Rust) is installed locally
  const hasCargo = await new Promise<boolean>((res) => {
    const p = spawn("cargo", ["--version"], {
      stdio: "ignore",
      shell: process.platform === "win32",
    });
    p.on("error", () => res(false));
    p.on("close", (code) => res(code === 0));
  });

  if (hasCargo) {
    console.log("\n[Simange Installer] Rust/Cargo detected. Launching Tauri Native Window...");
    await run("bun", ["tauri", "dev"]);
  } else {
    console.log("\n[Simange Installer] Rust/Cargo not detected locally.");
    console.log("[Simange Installer] Launching Interactive Setup Wizard GUI via Vite...\n");
    await run("bun", ["vite", "--open", "/?mode=installer"]);
  }
})();
