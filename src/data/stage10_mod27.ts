import { ModuleItem, StageItem, VirtualFileNode } from '../types/academy';

const MODULE_27_FILESYSTEM: Record<string, VirtualFileNode> = {
  home: {
    name: 'home',
    type: 'dir',
    permissions: 'drwxr-xr-x',
    owner: 'root',
    children: {
      cadet: {
        name: 'cadet',
        type: 'dir',
        permissions: 'drwxr-xr-x',
        owner: 'cadet',
        children: {
          'burp_quickstart.txt': {
            name: 'burp_quickstart.txt',
            type: 'file',
            permissions: '-rw-r--r--',
            owner: 'cadet',
            content:
              '=== MODULE 27 BURP SUITE QUICKSTART ===\nLocal Proxy Listener: 127.0.0.1:8080\nTarget Web App: http://10.10.10.15\n\nCLI Inspection Checklist:\n1. Inspect front-page headers: curl -I http://10.10.10.15\n2. Inspect /login headers & Set-Cookie token: curl -i http://10.10.10.15/login\n3. Inspect /api/profile JSON response & flag: curl -i http://10.10.10.15/api/profile'
          }
        }
      }
    }
  }
};

export const STAGE10_MODULE_27: ModuleItem = {
  id: 'mod-27',
  stageId: 'stage-10',
  number: 27,
  title: 'Module 27: Burp Suite for Beginners',
  summary:
    'Set up Burp Suite Community Edition on 127.0.0.1:8080 without headaches, master the 4 core beginner tabs (Intercept, HTTP History, Repeater, Decoder), read and edit raw HTTP requests, and bridge terminal curl scripts into Burp.',
  unlocked: true,
  lessons: [
    {
      id: 'lesson-27-1',
      moduleId: 'mod-27',
      number: '27.1',
      title: 'Burp Suite for Beginners',
      subtitle:
        'Sit at the post-office inspection desk between your browser and the web server to pause, read, decode, and replay HTTP requests.',
      estimatedMinutes: 22,
      xp: 300,
      analogy: {
        objectTitle: 'The Post-Office Inspection Desk Sitting Between Your Browser and the Website',
        simpleStory:
          'Normally, clicking a button in your browser sends a sealed letter (an HTTP request) straight to the website server in a split second. **Burp Suite** acts as a friendly post-office inspection desk sitting right in the middle on your own computer (`127.0.0.1:8080`). When Burp is active, every outgoing letter stops on your desk first so you can read the hidden headers, cookies, and form fields—or change `plan=basic` to `plan=vip`—before clicking "Forward" to let it continue!',
        technicalStory:
          'Burp Suite operates as a local man-in-the-middle (MITM) HTTP/HTTPS intercepting proxy bound by default to `127.0.0.1:8080`. By routing browser or CLI traffic through this loopback socket, testers can inspect, modify, drop, or replay raw application-layer HTTP requests bypassing client-side DOM or JavaScript restrictions.',
        mappings: [
          {
            realWorld: 'Post-Office Inspection Desk in Your Own Room',
            cyberTerm: 'Burp Proxy Listener (`127.0.0.1:8080`)',
            plainMeaning:
              'A local doorway on port 8080 of your own machine where browser traffic passes through before reaching the internet.'
          },
          {
            realWorld: 'Holding a Letter on the Desk to Edit It Live',
            cyberTerm: 'Proxy -> Intercept Tab (Forward / Drop)',
            plainMeaning:
              'Freezes a single live web request in mid-air so you can read or edit it before clicking Forward.'
          },
          {
            realWorld: 'Security Camera Logbook of Every Letter Sent Today',
            cyberTerm: 'Proxy -> HTTP History Tab',
            plainMeaning:
              'Quietly records every single request and server response in a clean table, even while Intercept is turned OFF.'
          },
          {
            realWorld: 'Photocopier That Lets You Test 20 Edited Versions Fast',
            cyberTerm: 'Repeater Tab (`Ctrl + R`)',
            plainMeaning:
              'Copies one captured request into a split-screen lab where you can tweak parameters and click Send 20 times without touching the browser.'
          },
          {
            realWorld: 'Instant Secret-Code Translator Ring',
            cyberTerm: 'Decoder Tab',
            plainMeaning:
              'Translates scrambled-looking Base64 (`eyJ...==`), URL-encoded (`%20`), or Hex strings back into readable English with one click.'
          }
        ]
      },
      cyberLinuxBridge: {
        title: 'Why Client-Side Browser Checks Are Never Security (& Bridging Linux `curl -x` with Burp)',
        whyItMattersSimple:
          'A website developer might lock a dropdown menu in HTML or use JavaScript to stop you from typing a different `user_id`. Because Burp sits AFTER the browser, it lets you edit the raw HTTP text travelling to the Linux web server (`Apache` or `Nginx`). This proves why backend server code must always re-check every input and permission! Even better, adding `-x http://127.0.0.1:8080` to a Linux `curl` command routes your terminal traffic straight into Burp’s HTTP History.',
        whyItMattersTechnical:
          'Client-side controls (HTML `disabled`/`hidden` attributes, JavaScript validation) execute inside an untrusted user agent. Intercepting traffic at `127.0.0.1:8080` exposes the raw HTTP payload parsed by backend Linux daemons, demonstrating why server-side validation and authorization checks are mandatory.',
        topTargets: [
          {
            artifact: 'Hidden Form Fields & ID Parameters (`user_id=104&plan=basic`)',
            locationExample: 'Burp Repeater (Ctrl + R)',
            hackerUse:
              'Change `user_id=104` to `user_id=101` (IDOR) or `plan=basic` to `plan=admin` after the browser’s JavaScript checks have already run.',
            defenderFix:
              'Enforce server-side session ownership checks and strict input allowlists in backend Python/Node/PHP handlers.'
          },
          {
            artifact: 'Base64 Session Cookies (`Cookie: session=eyJ1c2VyIjoiZ3Vlc3QifQ==`)',
            locationExample: 'Burp Decoder Tab',
            hackerUse:
              'Send the cookie value to Decoder, decode from Base64 (`{"user":"guest"}`), edit to `{"user":"admin"}`, re-encode, and replay.',
            defenderFix:
              'Cryptographically sign or encrypt session tokens (HMAC/JWT secret or server-side session IDs) so tampered cookies are rejected.'
          },
          {
            artifact: 'Linux CLI Scripts Routed Through Burp (`curl -x`)',
            locationExample: 'curl -x http://127.0.0.1:8080 http://10.10.10.15',
            hackerUse:
              'Feed terminal `curl` requests or Python scripts through Burp on `127.0.0.1:8080` so every request is logged in HTTP History and ready for Repeater.',
            defenderFix:
              'Monitor web access logs (`/var/log/apache2/access.log`) for rapid parameter fuzzing and sequential ID enumeration.'
          }
        ]
      },
      visualModel: {
        title: 'Headache-Free Setup, the 4 Beginner Tabs & Decoding Raw HTTP Traffic',
        type: 'http-inspector',
        subtitleSimple:
          'Click through the 4 cards below to set up Burp on `127.0.0.1:8080`, master the 4 core tabs (Intercept, HTTP History, Repeater, Decoder), and inspect a real captured HTTP Request and Response.',
        subtitleTechnical:
          'Step-by-step walkthrough covering local proxy binding (`127.0.0.1:8080`), core Burp Suite Community workflows, and line-by-line HTTP/1.1 request/response dissection.',
        steps: [
          {
            id: 'step-27-1',
            actor: 'Step 1 · Setting Up Without Headaches',
            label: 'Local Listener (`127.0.0.1:8080`) & The 2 Ways to Connect Your Browser',
            simpleDesc:
              'Burp Suite Community Edition comes pre-installed on Kali Linux and the TryHackMe AttackBox. As soon as you open a temporary project, Burp quietly listens on your own computer at **`127.0.0.1:8080`**. You have two easy ways to connect a browser: **(1) Burp’s Built-in Browser** (click "Open Browser" inside `Proxy -> Intercept`—zero configuration needed, it just works!), or **(2) Firefox + FoxyProxy extension** pointed at `127.0.0.1` port `8080` (plus importing Burp’s CA certificate from `http://burp` if you are testing HTTPS sites).',
            technicalDesc:
              'Burp initializes an HTTP/HTTPS proxy listener on loopback socket `127.0.0.1:8080`. The embedded Chromium browser is pre-configured with proxy routing and trusts Burp’s dynamic CA certificate out of the box, whereas external browsers (Firefox) require FoxyProxy routing to `127.0.0.1:8080` and manual CA certificate import.',
            packetOrCommandPreview:
              '=== BURP SUITE BEGINNER SETUP FLOW ===\n[Your Browser]  --->  [Burp Proxy: 127.0.0.1:8080]  --->  [Target Server: 10.10.10.15:80]\n\nOPTION 1 (Easiest - Zero Setup!): Go to Proxy -> Intercept -> Click "Open Browser".\nOPTION 2 (Firefox): Set FoxyProxy to IP 127.0.0.1, Port 8080 (+ import CA cert from http://burp for HTTPS).'
          },
          {
            id: 'step-27-2',
            actor: 'Step 2 · The 4 Tabs You Actually Need',
            label: 'Intercept, HTTP History, Repeater (Ctrl+R), and Decoder',
            simpleDesc:
              'Ignore the other 10 tabs in Burp for now—95% of beginner web hacking happens in just 4 places! **1. `Proxy -> Intercept`** pauses live requests so you can click Forward or Drop (Warning: if your browser hangs and stops loading pages, you left `Intercept is on` toggled ON!). **2. `Proxy -> HTTP History`** logs a clean timeline of every request and response even while Intercept is OFF. **3. `Repeater` (`Ctrl+R`)** lets you send any request from History into a test lab to tweak one cookie or parameter and click **Send** 20 times cleanly. **4. `Decoder`** decodes and encodes Base64, URL encoding (`%20`), and Hex in one click.',
            technicalDesc:
              'Effective workflow keeps `Proxy -> Intercept` disabled during normal browsing while capturing traffic passively in `Proxy -> HTTP History`. Interesting requests are forwarded via `Ctrl+R` to `Repeater` for iterative manipulation, while encoded tokens are analyzed in `Decoder`.',
            packetOrCommandPreview:
              '=== THE 4 CORE BURP TABS FOR BEGINNERS ===\n1. Proxy -> Intercept    : Pause a live request to edit, Forward, or Drop.\n   [!] #1 BEGINNER PANIC : "My browser stopped loading!" -> Turn "Intercept is on" back OFF!\n2. Proxy -> HTTP History : Full timeline log of all browser traffic (works while Intercept is OFF).\n3. Repeater (Ctrl + R)   : Right-click any request -> Send to Repeater -> Edit & click Send 20x fast!\n4. Decoder               : 1-click decode/encode for Base64 (eyJ...==), URL (%20), and Hex.'
          },
          {
            id: 'step-27-3',
            actor: 'Step 3 · Inside a Captured HTTP Request',
            label: 'Dissecting `POST /api/profile HTTP/1.1` in Repeater',
            simpleDesc:
              'When you send a request to **Repeater** (`Ctrl+R`), the left panel shows the raw plain-text letter your browser sent. The top line shows the method and path (`POST /api/profile HTTP/1.1`). Below that are the headers, including a Base64-encoded session cookie (`session=eyJ1c2VyIjoiZ3Vlc3QifQ==`). After one blank line sits the request body (`user_id=104&plan=basic`)—every single word here is editable before you click **Send**!',
            technicalDesc:
              'An HTTP/1.1 request message consists of the request line (`METHOD /path HTTP/1.1`), header fields (`Host`, `Cookie`, `Content-Type`), an empty CRLF line (`\\r\\n\\r\\n`), and the form-urlencoded payload body.',
            packetOrCommandPreview:
              'POST /api/profile HTTP/1.1\nHost: 10.10.10.15\nCookie: session=eyJ1c2VyIjoiZ3Vlc3QifQ==\nContent-Type: application/x-www-form-urlencoded\nContent-Length: 23\n\nuser_id=104&plan=basic'
          },
          {
            id: 'step-27-4',
            actor: 'Step 4 · Inside the Server’s HTTP Response',
            label: 'Dissecting `HTTP/1.1 200 OK` & JSON Body',
            simpleDesc:
              'The right panel of **Repeater** immediately shows the web server’s raw reply. The first line gives the status code (`HTTP/1.1 200 OK`, or `302 Found` if the server is redirecting you to another page). The headers reveal the Linux web server version (`Server: Apache/2.4.41 (Ubuntu)`) and any new cookies (`Set-Cookie: ...`). Below the blank line sits the raw JSON data returned by the server!',
            technicalDesc:
              'The HTTP response message displays status code semantics (`200 OK`, `302 Found`), server banner metadata (`Apache/2.4.41 (Ubuntu)`), `Set-Cookie` state assignments, and the `application/json` response payload.',
            packetOrCommandPreview:
              'HTTP/1.1 200 OK\nServer: Apache/2.4.41 (Ubuntu)\nSet-Cookie: role_hint=repeater_master; Path=/; HttpOnly\nContent-Type: application/json\n\n{"status":"ok","user_id":104,"role":"guest","plan":"basic"}'
          }
        ]
      },
      commands: [
        {
          level: 'Baby Step',
          title: 'Launch Burp Suite from the Terminal Without Freezing Your Shell',
          fullCommand: 'burpsuite &',
          summarySimple:
            'Starts the graphical Burp Suite application on Kali Linux or the AttackBox while the `&` symbol keeps your terminal prompt free so you can keep typing other commands.',
          summaryTechnical:
            'Spawns the `burpsuite` GUI process as an asynchronous background job (`&`) in the current shell session.',
          sampleOutput:
            '[1] 3412\n[*] Launching Burp Suite Community Edition...\n[*] Default Proxy Listener active on 127.0.0.1:8080',
          tokens: [
            {
              part: 'burpsuite',
              role: 'command',
              simpleMeaning:
                'Launches Burp Suite Community Edition (which listens locally on `127.0.0.1:8080` by default).',
              technicalMeaning: 'Executes the Burp Suite Java launcher script.'
            },
            {
              part: '&',
              role: 'operator',
              simpleMeaning:
                'Runs the program in the background so your terminal window does not get locked up while Burp is open.',
              technicalMeaning: 'Shell background job operator returning prompt control immediately.'
            }
          ]
        },
        {
          level: 'Real Usage',
          title: 'Inspect Raw Login Headers and Cookies from the Terminal (`curl -i`)',
          fullCommand: 'curl -i http://10.10.10.15/login',
          summarySimple:
            'Fetches `/login` from `10.10.10.15` and prints both the HTTP response headers (like `Server:` and `Set-Cookie:`) and the HTML body—showing you the exact same raw text Burp displays!',
          summaryTechnical:
            'Sends an HTTP `GET` request to `http://10.10.10.15/login` with `-i` (`--include`) to render response status, headers (`Set-Cookie`), and body on `stdout`.',
          sampleOutput:
            'HTTP/1.1 200 OK\nServer: Apache/2.4.41 (Ubuntu)\nSet-Cookie: session=eyJ1c2VyIjoiZ3Vlc3QifQ==; Path=/\nContent-Type: text/html; charset=UTF-8\n\n<html><body><form action="/api/profile" method="POST">...</form></body></html>',
          tokens: [
            {
              part: 'curl',
              role: 'command',
              simpleMeaning:
                'The terminal web client that sends raw HTTP requests and prints the server’s exact response.',
              technicalMeaning: 'Command-line URL transfer utility.'
            },
            {
              part: '-i',
              role: 'flag',
              simpleMeaning:
                'Stands for "Include headers"—prints the `HTTP/1.1 200 OK`, `Server:`, and `Set-Cookie:` lines at the top of the output.',
              technicalMeaning: 'Includes HTTP response headers in the output stream above the response body.'
            },
            {
              part: 'http://10.10.10.15/login',
              role: 'argument',
              simpleMeaning:
                'The target login page URL you are inspecting.',
              technicalMeaning: 'Target HTTP endpoint URI.'
            }
          ]
        },
        {
          level: 'CTF Power Move',
          title: 'Route Any Terminal `curl` Request Straight Through Burp Suite (`curl -x`)',
          fullCommand: 'curl -x http://127.0.0.1:8080 http://10.10.10.15',
          summarySimple:
            'Tells `curl` to send its web request through your local Burp Suite proxy desk (`-x http://127.0.0.1:8080`) first—so your terminal request shows up inside Burp’s HTTP History ready to send to Repeater!',
          summaryTechnical:
            'Configures `curl` to proxy (`-x` / `--proxy`) the HTTP request through Burp’s local listener (`http://127.0.0.1:8080`), logging the transaction in Burp HTTP History.',
          sampleOutput:
            '[Routed via 127.0.0.1:8080 -> Logged in Burp Proxy -> HTTP History #14]\n<html><body><h1>CyberForge Portal (10.10.10.15)</h1></body></html>',
          tokens: [
            {
              part: 'curl',
              role: 'command',
              simpleMeaning:
                'Sends an HTTP request from the Linux terminal.',
              technicalMeaning: 'Invokes the `curl` HTTP client.'
            },
            {
              part: '-x http://127.0.0.1:8080',
              role: 'flag',
              simpleMeaning:
                '`-x` stands for "Proxy"—tells `curl` to route the request through Burp Suite listening at `127.0.0.1:8080` on your own machine.',
              technicalMeaning: 'Specifies the HTTP proxy server address and port (`--proxy http://127.0.0.1:8080`).'
            },
            {
              part: 'http://10.10.10.15',
              role: 'argument',
              simpleMeaning:
                'The final destination website that Burp forwards your request to.',
              technicalMeaning: 'Destination target URL.'
            }
          ]
        }
      ],
      annotatedOutputs: [
        {
          id: 'mod27-out-request',
          title: 'Annotated Raw HTTP Request in Burp Repeater (`POST /api/profile HTTP/1.1`)',
          command: 'POST /api/profile HTTP/1.1 (Captured in Burp Repeater)',
          contextSimple:
            'Click or hover through each line of this captured request in Burp Repeater to see what every header and body field does—and which parts you can edit before clicking Send!',
          contextTechnical:
            'Line-by-line inspection of an intercepted `application/x-www-form-urlencoded` HTTP/1.1 `POST` request in Burp Repeater.',
          lines: [
            {
              line: 'POST /api/profile HTTP/1.1',
              annotationSimple:
                'The Request Line: `POST` means we are sending form data to the path `/api/profile` using protocol version `HTTP/1.1`.',
              annotationTechnical:
                'HTTP Request-Line specifying the `POST` method, target URI `/api/profile`, and protocol version `HTTP/1.1`.'
            },
            {
              line: 'Host: 10.10.10.15',
              annotationSimple:
                'Tells the web server which target IP or domain name (`10.10.10.15`) this letter is addressed to.',
              annotationTechnical:
                'Mandatory HTTP/1.1 `Host` header used by Apache/Nginx for virtual-host routing.'
            },
            {
              line: 'Cookie: session=eyJ1c2VyIjoiZ3Vlc3QifQ==',
              annotationSimple:
                'Look at `eyJ1c2VyIjoiZ3Vlc3QifQ==`—ending in `==` is a classic clue for **Base64**! Send it to Burp **Decoder** and it reveals `{"user":"guest"}`.',
              annotationTechnical:
                'Session cookie carrying a Base64-encoded JSON string (`{"user":"guest"}`) vulnerable to tampering if unsigned.'
            },
            {
              line: 'Content-Type: application/x-www-form-urlencoded',
              annotationSimple:
                'Tells the server that the body at the bottom is formatted as standard `key=value&key2=value2` form pairs.',
              annotationTechnical:
                'MIME type indicating URL-encoded key-value pairs in the request payload.'
            },
            {
              line: 'user_id=104&plan=basic',
              annotationSimple:
                'The Request Body (right below the blank line)! In **Repeater**, you can change `user_id=104` to `101` or `plan=basic` to `admin` and click **Send**!',
              annotationTechnical:
                'Form payload parameters subject to IDOR (`user_id`) and mass-assignment/parameter tampering (`plan`).'
            }
          ]
        },
        {
          id: 'mod27-out-response',
          title: 'Annotated Raw HTTP Response in Burp Repeater (`HTTP/1.1 200 OK`)',
          command: 'HTTP/1.1 200 OK (Returned by 10.10.10.15)',
          contextSimple:
            'Here is the server’s reply on the right side of Burp Repeater after we click Send.',
          contextTechnical:
            'Analyzing the HTTP/1.1 status line, server banner, `Set-Cookie` header, and JSON response payload.',
          lines: [
            {
              line: 'HTTP/1.1 200 OK',
              annotationSimple:
                'Status Line: `200 OK` means the server accepted our request! (If you see `302 Found` plus a `Location:` header, the server is redirecting you to another page).',
              annotationTechnical:
                'Status-Line returning `200 OK` (contrast with `302 Found` redirect responses).'
            },
            {
              line: 'Server: Apache/2.4.41 (Ubuntu)',
              annotationSimple:
                'Reveals that the target is running the `Apache 2.4.41` web server on an `Ubuntu` Linux machine.',
              annotationTechnical:
                'Server banner disclosing daemon version (`Apache/2.4.41`) and underlying OS distribution (`Ubuntu`).'
            },
            {
              line: 'Set-Cookie: session=eyJ1c2VyIjoiZ3Vlc3QifQ==; Path=/; HttpOnly',
              annotationSimple:
                '`Set-Cookie:` is how the server hands your browser a new wristband cookie to store for future requests.',
              annotationTechnical:
                'Response header instructing the client to store the `session` cookie scoped to `/` with `HttpOnly` enabled.'
            },
            {
              line: 'Content-Type: application/json\n\n{"status":"ok","user_id":104,"plan":"basic","flag":"flag{burp_suite_repeater_detective_27}"}',
              annotationSimple:
                'Below the blank line sits the server’s JSON body—showing the account profile fields and our verification flag!',
              annotationTechnical:
                '`application/json` payload returned by the `/api/profile` endpoint.'
            }
          ]
        }
      ],
      ctfBridge: {
        roomName: 'Inspecting Raw HTTP Headers, Base64 Cookies & API Responses',
        platform: 'TryHackMe',
        scenarioSimple:
          'Before tackling the 4 "Burp Repeater Detective" challenges in the quiz section below, use `curl -I` and `curl -i` in the terminal against `10.10.10.15` to inspect the raw headers on `/`, spot the Base64 `Set-Cookie` on `/login`, and read the JSON response on `/api/profile` to capture the flag!',
        scenarioTechnical:
          'Perform CLI HTTP header inspection (`curl -I http://10.10.10.15`) and full response inspection (`curl -i http://10.10.10.15/login`, `curl -i http://10.10.10.15/api/profile`) mirroring Burp HTTP History and Repeater.',
        clueToLookFor:
          'Run `curl -i http://10.10.10.15/login` to see the Base64 `session=eyJ1c2VyIjoiZ3Vlc3QifQ==` cookie, then run `curl -i http://10.10.10.15/api/profile` to grab the flag from the JSON body!',
        numberOneMistake:
          'Leaving `Proxy -> Intercept` turned ON in Burp Suite and wondering why every website in your browser is spinning forever without loading!',
        proTip:
          'Keep `Intercept is off` while browsing normally, then look inside `Proxy -> HTTP History`, right-click the interesting request, and press `Ctrl + R` to send it to **Repeater**.'
      },
      lab: {
        id: 'lab-27-1',
        title: 'Micro-Lab 27: Inspect Raw Headers & Base64 Cookies with curl -I / curl -i',
        scenarioSimple:
          'Warm up your raw HTTP inspection skills in the terminal before solving the 4 "Burp Repeater Detective" challenges below: (1) check the server’s response headers with `curl -I http://10.10.10.15`, (2) inspect the `/login` response headers and Base64 `Set-Cookie` with `curl -i http://10.10.10.15/login`, and (3) inspect the `/api/profile` response with `curl -i http://10.10.10.15/api/profile` to claim your flag!',
        scenarioTechnical:
          'Execute `curl -I http://10.10.10.15`, `curl -i http://10.10.10.15/login`, and `curl -i http://10.10.10.15/api/profile` to inspect raw HTTP/1.1 headers, Base64 cookies, and JSON responses.',
        targetIp: '10.10.10.15',
        initialDir: '/home/cadet',
        username: 'cadet',
        hostname: 'cyberforge-burplab',
        flagValue: 'flag{burp_suite_repeater_detective_27}',
        xpReward: 300,
        objectives: [
          {
            id: 'obj-27-1',
            label: 'Inspect raw HTTP response headers (`curl -I http://10.10.10.15`)',
            checkCommandOrOutput: 'curl -I http://10.10.10.15|Apache/2.4.41'
          },
          {
            id: 'obj-27-2',
            label: 'Inspect the `/login` Base64 cookie (`curl -i http://10.10.10.15/login`)',
            checkCommandOrOutput: 'curl -i http://10.10.10.15/login|eyJ1c2VyIjoiZ3Vlc3QifQ=='
          },
          {
            id: 'obj-27-3',
            label: 'Inspect `/api/profile` (`curl -i http://10.10.10.15/api/profile`) and submit the flag',
            checkCommandOrOutput: 'curl -i http://10.10.10.15/api/profile|curl http://10.10.10.15/api/profile|flag{burp_suite_repeater_detective_27}'
          }
        ],
        hints: [
          'Hint 1: Run `curl -I http://10.10.10.15` to view ONLY the HTTP response headers (notice `Server: Apache/2.4.41 (Ubuntu)`).',
          'Hint 2: Next, run `curl -i http://10.10.10.15/login` to see both headers and body, including `Set-Cookie: session=eyJ1c2VyIjoiZ3Vlc3QifQ==`.',
          'Full Working Solution: Run `curl -I http://10.10.10.15`, then `curl -i http://10.10.10.15/login`, and finally `curl -i http://10.10.10.15/api/profile`. Copy `flag{burp_suite_repeater_detective_27}` and submit it below!'
        ],
        filesystem: MODULE_27_FILESYSTEM,
        simulatedNetwork: {
          ports: [
            {
              port: 22,
              protocol: 'tcp',
              state: 'open',
              service: 'ssh',
              version: 'OpenSSH 8.9p1 Ubuntu',
              beginnerNote: 'Door 22: SSH Remote Terminal'
            },
            {
              port: 80,
              protocol: 'tcp',
              state: 'open',
              service: 'http',
              version: 'Apache httpd 2.4.41 ((Ubuntu))',
              beginnerNote: 'Door 80: Target Web Application'
            }
          ],
          httpRoutes: {
            '/': {
              status: 200,
              statusText: 'OK',
              headers: {
                Server: 'Apache/2.4.41 (Ubuntu)',
                'X-Burp-Tip': 'Inspect /login and /api/profile with curl -i',
                'Content-Type': 'text/html; charset=UTF-8'
              },
              body: '<html><body><h1>CyberForge Web Portal</h1><p>Endpoints: /login and /api/profile</p></body></html>'
            },
            '/login': {
              status: 200,
              statusText: 'OK',
              headers: {
                Server: 'Apache/2.4.41 (Ubuntu)',
                'Set-Cookie': 'session=eyJ1c2VyIjoiZ3Vlc3QifQ==; Path=/; HttpOnly',
                'Content-Type': 'text/html; charset=UTF-8'
              },
              body: '<html><body><h2>Login Portal</h2><form action="/api/profile" method="POST"><input type="hidden" name="user_id" value="104" /><input type="hidden" name="plan" value="basic" /></form></body></html>'
            },
            '/api/profile': {
              status: 200,
              statusText: 'OK',
              headers: {
                Server: 'Apache/2.4.41 (Ubuntu)',
                'Set-Cookie': 'session=eyJ1c2VyIjoiZ3Vlc3QifQ==; Path=/; HttpOnly',
                'Content-Type': 'application/json'
              },
              body: '{"status":"ok","user_id":104,"role":"guest","plan":"basic","decoded_cookie":{"user":"guest"},"flag":"flag{burp_suite_repeater_detective_27}"}'
            }
          }
        }
      },
      quizQuestion: {
        question:
          'You open Burp Suite’s browser, type `http://10.10.10.15`, press Enter, and the browser tab just spins forever without loading the page. What is the #1 reason this happens?',
        options: [
          'The Linux kernel crashed',
          '`Proxy -> Intercept` is still toggled ON (`Intercept is on`), so Burp is holding your request paused on the desk waiting for you to click Forward or turn Intercept OFF!',
          'Port 80 only works on Windows',
          'You need to buy Burp Suite Enterprise first'
        ],
        correctIndex: 1,
        explanation:
          'Every web hacker does this at least once! When `Intercept is on` is active, Burp freezes every outgoing request until you either click Forward or toggle it back to `Intercept is off`.'
      },
      quizQuestions: [
        {
          question:
            '[Burp Repeater Detective 1 of 4] You click a link in your browser while Burp is running, and the browser tab spins endlessly without loading anything. Before restarting your computer, what should you check first inside Burp?',
          options: [
            'Check `Proxy -> Intercept`—`Intercept is on` is holding the request paused! Click Forward or toggle it to `Intercept is off`',
            'Delete your `/etc/hosts` file',
            'Reinstall Firefox',
            'Clear the Decoder tab'
          ],
          correctIndex: 0,
          explanation:
            'Spot on! Leaving `Intercept is on` pauses your browser’s traffic at Burp’s desk. Toggling it to `Intercept is off` lets pages load normally while still logging everything in `HTTP History`.'
        },
        {
          question:
            '[Burp Repeater Detective 2 of 4] In `Proxy -> HTTP History`, you spot the header `Cookie: session=eyJ1c2VyIjoiZ3Vlc3QifQ==`. Which Burp tab lets you translate that `eyJ...==` string into readable text (`{"user":"guest"}`) with one click?',
          options: [
            'The **Decoder** tab (using Decode as -> Base64)',
            'The **Project Options** tab',
            'The **Target Scope** tab',
            'The **Drop** button'
          ],
          correctIndex: 0,
          explanation:
            'Bingo! Strings ending in `=` or `==` (and starting with `eyJ` for JSON objects) are Base64-encoded. Sending them to **Decoder** and clicking **Decode as Base64** reveals the plaintext JSON immediately.'
        },
        {
          question:
            '[Burp Repeater Detective 3 of 4] You want to test changing `user_id=104` to `101`, `102`, `103`, and `105` in `POST /api/profile` to check for an IDOR flaw. Why should you press `Ctrl + R` to send the request to **Repeater** instead of using `Proxy -> Intercept`?',
          options: [
            'Because **Repeater** lets you edit the request and click **Send** 20 times in a row cleanly without refreshing the browser or fighting background page requests',
            'Because `Proxy -> Intercept` cannot edit POST requests',
            'Because Repeater automatically cracks SSH passwords',
            'Because Repeater disables the target firewall'
          ],
          correctIndex: 0,
          explanation:
            'Exactly! In **Repeater** (`Ctrl + R`), you get a side-by-side Request and Response view where you can tweak one number and hit **Send** as many times as you want in seconds.'
        },
        {
          question:
            '[Burp Repeater Detective 4 of 4] In Repeater, you submit a login request and the right-hand Response panel shows `HTTP/1.1 302 Found` along with the header `Location: /dashboard`. What does `302 Found` tell you?',
          options: [
            'The server crashed with an internal error',
            'The server is **redirecting** your browser to `/dashboard` (a very common sign that your login or action succeeded!)',
            'There are 302 open ports on the server',
            'Your request was blocked by Burp'
          ],
          correctIndex: 1,
          explanation:
            'Nice detective work! `302 Found` (or `301 Moved Permanently`) is an HTTP redirect telling the client to go to the URL listed in the `Location:` header (`/dashboard`).'
        },
        {
          question:
            '[Quick Check 1 — What Is an Intercepting Proxy?] In plain English, what does an intercepting proxy like Burp Suite do?',
          options: [
            'It sits between your browser and the web server so you can view, pause, edit, and replay the raw HTTP requests and responses travelling back and forth',
            'It encrypts your hard drive with a password',
            'It replaces the Linux kernel with Windows',
            'It scans all 65,535 UDP ports automatically'
          ],
          correctIndex: 0,
          explanation:
            'Correct! Just like our post-office inspection desk analogy, an intercepting proxy sits between your browser and the server so no HTTP letter passes by unseen.'
        },
        {
          question:
            '[Quick Check 2 — Default Local IP & Port] By default, on which local IP address and port number does Burp Suite listen for your browser’s traffic?',
          options: [
            '`127.0.0.1:8080`',
            '`0.0.0.0:22`',
            '`192.168.1.1:53`',
            '`10.10.10.15:445`'
          ],
          correctIndex: 0,
          explanation:
            'Memorize `127.0.0.1:8080`! That is why FoxyProxy and `curl -x http://127.0.0.1:8080` both point to `127.0.0.1` (localhost) on port `8080`.'
        },
        {
          question:
            '[Quick Check 3 — Why Pages Hang] If you forget to turn `Proxy -> Intercept` OFF after pausing a request, what happens in your web browser?',
          options: [
            'Every new page load hangs and spins waiting for you to click Forward (or turn Intercept off) inside Burp',
            'Burp Suite closes automatically after 5 seconds',
            'Your browser bypasses Burp automatically',
            'Your OpenVPN tunnel disconnects'
          ],
          correctIndex: 0,
          explanation:
            'Right! Whenever a browser connected to Burp suddenly stops loading pages, check `Proxy -> Intercept` first—99% of the time `Intercept is on` is waiting on you.'
        },
        {
          question:
            '[Quick Check 4 — HTTP History vs. Repeater] How do `Proxy -> HTTP History` and `Repeater` work together during a normal web CTF?',
          options: [
            'You browse the site normally with Intercept OFF while **HTTP History** logs every request; then you right-click an interesting request in History and send it to **Repeater** (`Ctrl+R`) to modify and replay it',
            'HTTP History is only for SSH, and Repeater is only for FTP',
            'You must delete HTTP History before opening Repeater',
            'Repeater only works when HTTP History is disabled'
          ],
          correctIndex: 0,
          explanation:
            'That is the exact pro workflow: browse smoothly with Intercept OFF -> spot the target request in `HTTP History` -> press `Ctrl + R` to test changes in `Repeater`!'
        },
        {
          question:
            '[Quick Check 5 — What Decoder Does] What is the purpose of Burp Suite’s **Decoder** tab?',
          options: [
            'To quickly decode or encode formats like Base64, URL encoding (`%20`), and Hex that appear inside cookies, parameters, or headers',
            'To crack WPA2 Wi-Fi passwords',
            'To scan subnets with CIDR notation',
            'To format Linux hard drives'
          ],
          correctIndex: 0,
          explanation:
            'Spot on! Decoder is your built-in translator for Base64, URL-encoded characters (`%3D`, `%20`), HTML entities, and Hex strings.'
        },
        {
          question:
            '[Quick Check 6 — Why Client-Side Checks Fail] A web form uses a disabled HTML input `<input name="plan" value="basic" disabled>` so users cannot type `"admin"` in the browser. Why doesn’t that protect the server?',
          options: [
            'Because an attacker can capture the outgoing request in Burp Suite (after it leaves the browser) and edit `plan=basic` to `plan=admin` before the Linux web server receives it',
            'Because Linux servers ignore all POST requests',
            'Because HTML only works on mobile phones',
            'It DOES protect the server completely'
          ],
          correctIndex: 0,
          explanation:
            '100% right! Anything enforced only in the browser (HTML attributes or JavaScript checks) can be bypassed in 2 seconds with Burp Suite—so the backend server must always validate inputs and permissions.'
        }
      ]
    }
  ]
};

export const STAGE10_WEB_WINDOWS_ADDONS: StageItem = {
  id: 'stage-10',
  number: 10,
  title: 'Stage 10: Web & Windows Add-ons',
  tagline:
    'Practical web proxy workflows (Burp Suite Community Edition) and essential cross-platform offensive/defensive add-on modules.',
  status: 'active',
  modules: [STAGE10_MODULE_27]
};
