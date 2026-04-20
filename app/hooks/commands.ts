import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { paths, files } from "@/app/lib/definitions";

export function useTerminal() {
  const searchParams = useSearchParams();
  const params = new URLSearchParams(searchParams);
  const pathname = usePathname();
  const { replace } = useRouter();

  function ls(path?: string) {
    const searchPath = path ?? searchParams.get("path") ?? "/home";

    const dirs = paths
      .filter((p) => {
        const parent = p.substring(0, p.lastIndexOf("/")) || "/";
        return parent === searchPath && p !== searchPath;
      })
      .map((p) => `DIR:${p.split("/").pop()}`);

    const fileEntries = Object.entries(files)
      .filter(([, file]) => file.path === searchPath)
      .map(([name]) => name);

    return [...dirs, ...fileEntries].join("  ");
  }

  function cd(path: string) {
    const currentPath = searchParams.get("path") ?? "/home";

    const resolved = path.startsWith("/")
      ? path
      : `${currentPath}/${path}`.replace("//", "/");

    if (paths.includes(resolved)) {
      params.set("path", resolved);
    } else {
      return "Not a valid location";
    }
    replace(`${pathname}?${params.toString()}`);
    return "";
  }

  function cat(fileName: string) {
    let resolvedPath = searchParams.get("path") ?? "/home";
    let resolvedName = fileName;

    if (fileName.includes("/")) {
      const lastSlash = fileName.lastIndexOf("/");
      resolvedPath = fileName.startsWith("/")
        ? fileName.substring(0, lastSlash) || "/"
        : `${resolvedPath}/${fileName.substring(0, lastSlash)}`.replace(
            "//",
            "/",
          );
      resolvedName = fileName.substring(lastSlash + 1);
    }

    const entry = Object.entries(files).find(
      ([name, file]) => name === resolvedName && file.path === resolvedPath,
    );

    if (!entry) return `cat: ${fileName}: No such file or directory`;
    return entry[1].content;
  }

  function ip() {
    return "192.168.1.1/24";
  }

  return { ls, cd, cat, ip };
}
