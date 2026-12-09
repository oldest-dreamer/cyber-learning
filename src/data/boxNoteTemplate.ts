export function buildBoxNoteTemplate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const formattedDate = `${year}-${month}-${day}`;

  return `=== BOX NOTES ===
Date: ${formattedDate}
Box / room name:
Platform: TryHackMe / Hack The Box
Target IP:
Difficulty:
OS guess (from ttl or banners):

--- 1. RECON ---
Command: nmap -sC -sV -oN nmap_initial.txt <IP>
Open ports (PORT / SERVICE / VERSION / NOTES):
-
Full port scan (-p-) result:

--- 2. ENUMERATION ---
Web: page source, robots.txt, headers:
Web: gobuster / ffuf command and findings:
Other services (FTP / SMB / SSH ...):
Usernames found:
Passwords / hashes found:

--- 3. FOOTHOLD ---
Idea / vulnerability:
How I got in:
Shell type (reverse / SSH):
user.txt flag:

--- 4. PRIVILEGE ESCALATION ---
Checked: sudo -l / SUID / cron / writable files / PATH / credentials in files / kernel version
Findings:
root.txt flag:

--- 5. LOOT AND LESSONS ---
What worked:
Where I got stuck:
New commands or tools I learned:
Mistakes to avoid next time:`;
}
