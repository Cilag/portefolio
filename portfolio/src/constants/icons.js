// Logos des compétences et des services (react-icons). Clé = libellé affiché dans constants/index.js.
import {
  SiProxmox, SiLinux, SiDocker, SiVmware, SiVirtualbox, SiVagrant, SiAnsible, SiTerraform, SiGnubash,
  SiGithubactions, SiWireguard, SiAdguard, SiCaddy, SiVaultwarden, SiHomeassistant, SiOllama, SiUptimekuma,
  SiPython, SiGo, SiJavascript, SiTypescript, SiReact, SiPhp, SiMysql, SiPostgresql, SiUnity, SiFigma,
  SiGooglecloud, SiPhilipshue,
} from "react-icons/si";
import { FaWindows, FaJava, FaNetworkWired, FaLock, FaServer, FaRobot, FaMusic, FaRoute } from "react-icons/fa";
import { TbBrandCSharp, TbRouter, TbNetwork, TbShieldLock, TbCertificate, TbDatabaseExport, TbBox } from "react-icons/tb";
import { VscTerminalPowershell } from "react-icons/vsc";

export const SKILL_ICONS = {
  Proxmox: SiProxmox,
  Linux: SiLinux,
  "Windows Server": FaWindows,
  VMware: SiVmware,
  VirtualBox: SiVirtualbox,
  Vagrant: SiVagrant,
  Docker: SiDocker,
  LXC: TbBox,
  systemd: FaServer,
  GNS3: TbNetwork,
  VyOS: TbRouter,
  VLAN: FaNetworkWired,
  WireGuard: SiWireguard,
  "DNS / AdGuard": SiAdguard,
  Caddy: SiCaddy,
  "PKI interne": TbCertificate,
  nftables: TbShieldLock,
  "sops / age": FaLock,
  Ansible: SiAnsible,
  Terraform: SiTerraform,
  Bash: SiGnubash,
  PowerShell: VscTerminalPowershell,
  "GitHub Actions": SiGithubactions,
  restic: TbDatabaseExport,
  "Uptime Kuma": SiUptimekuma,
  GCP: SiGooglecloud,
  Python: SiPython,
  Go: SiGo,
  "C#": TbBrandCSharp,
  Java: FaJava,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  React: SiReact,
  PHP: SiPhp,
  MySQL: SiMysql,
  PostgreSQL: SiPostgresql,
  Unity: SiUnity,
  Figma: SiFigma,
};

export const PROJECT_ICONS = {
  "Homelab Proxmox": SiProxmox,
  "Bordeaux Mobility": FaRoute,
  "AdGuard Home": SiAdguard,
  Vaultwarden: SiVaultwarden,
  "Reverse proxy *.home.arpa": SiCaddy,
  "Sauvegardes restic": TbDatabaseExport,
  "Supervision Uptime Kuma": SiUptimekuma,
  "Ollama & Jarvis": SiOllama,
  "Hermes Agent": FaRobot,
  "Routeur VyOS": TbRouter,
  "Home Assistant & objets connectés": SiHomeassistant,
  Melosphere: FaMusic,
};

export const DEVICE_ICONS = { Philips: SiPhilipshue };
