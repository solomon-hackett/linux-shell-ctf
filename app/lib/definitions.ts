export const files: Record<string, { content: string; path: string }> = {
  "token.txt": { content: "flag{y0u_f0und_m3}", path: "/home" },
  passwd: { content: "root:x:0:0:root:/root:/bin/bash", path: "/etc" },
};

export const paths: string[] = ["/", "/home", "/etc"];

export const commands: Record<
  string,
  { desc: string; usage: string; flags: Array<string> }
> = {
  cd: {
    desc: "Allows you to change your current directory",
    usage: "cd [directory]",
    flags: [],
  },
  ls: {
    desc: "Aists the contents of a directory.",
    usage: "ls [directory]",
    flags: [],
  },
  cat: {
    desc: "Outputs the content of a file.",
    usage: "cat [filename]",
    flags: [],
  },
  ip: {
    desc: "Outputs the machine's IP address.",
    usage: "ip address",
    flags: [],
  },
};
