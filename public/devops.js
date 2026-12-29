// The DevOps part of the format guide: DevOps, SRE, platform and system
// engineering. Same shape as software.js.
const code = (lang, marks, ...lines) => `\`\`\`${lang}${marks && ` {${marks}}`}\n${lines.join('\n')}\n\`\`\``;
const block = (name, ...lines) => `\`\`\`${name}\n${lines.join('\n')}\n\`\`\``;
const card = (title, note, text) => ({ title, note, text });

export const DEVOPS_TOPICS = {
  basics: {
    name: 'DevOps basics', theme: 'devops', pattern: 'dots', motions: ['devops', 'devopsengineer', 'devopsengineer deploying', 'automation'], templates: ['DevOps: what is it?'],
    examples: [
      card('The DevOps cycle', 'It goes round and never stops.', `## DevOps အဆင့်ဆင့်\n\n${block('cycle', 'Plan: စီစဉ်', 'Code: ရေး', 'Test: စစ်', 'Deploy: တင်', 'Monitor: စောင့်ကြည့်')}`),
      card('Before and after', 'What changes for a team.', `## DevOps မတိုင်ခင်နဲ့ နောက်ပိုင်း\n\n${block('compare', 'အရင်:', '- လက်နဲ့ deploy', '- တစ်လ တစ်ခါ', 'DevOps:', '- အလိုလို deploy', '- နေ့တိုင်း')}`),
      card('Who does what', 'Four jobs in one table.', '## ဘယ်သူ ဘာလုပ်လဲ\n\n| ရာထူး | အဓိက |\n|---|---|\n| DevOps | {green:မြန်မြန် ထုတ်} |\n| SRE | {blue:မကျအောင် ထိန်း} |\n| Platform | {orange:Tool ဆောက်ပေး} |\n| System | {purple:Server စီမံ} |'),
    ],
    ideas: ['DevOps ဆိုတာ ရာထူးလား၊ အလုပ်လုပ်ပုံလား?', 'DevOps, SRE, Platform ဘာကွာလဲ?', 'DevOps စလေ့လာမယ့်သူအတွက် roadmap', 'DORA metrics ၄ ခု', 'DevOps engineer ရဲ့ တစ်နေ့တာ'],
  },
  cicd: {
    name: 'CI/CD', theme: 'devops', pattern: 'circuit', motions: ['pipeline', 'gitops', 'deploy', 'rollback'], templates: ['CI/CD: from push to production'],
    examples: [
      card('GitHub Actions', 'Tests run at every push.', `## CI file လေးတစ်ခု\n\n${code('yaml', '1,5-8', 'on: push', 'jobs:', '  test:', '    runs-on: ubuntu-latest', '    steps:', '      - uses: actions/checkout@v7', '      - run: npm ci', '      - run: npm test')}`),
      card('From push to production', 'Each step has an icon.', `## Push ကနေ Production အထိ\n\n${block('process', ':git: Push: code တင်', ':test: Test: အလိုလို စစ်', ':package: Build: image လုပ်', ':rocket: Deploy: ထုတ်')}`),
      card('CI and CD', 'Two words that are often mixed up.', `## CI နဲ့ CD\n\n${block('compare', 'CI:', '- Code ပေါင်းတိုင်း စစ်', '- အမှား စောစော သိ', 'CD:', '- စစ်ပြီးသားကို ထုတ်', '- User ဆီ မြန်မြန် ရောက်')}`),
    ],
    ideas: ['CI/CD ကို ၁ မိနစ်နဲ့', 'Pipeline ဘာလို့ နှေးလဲ? ဖြေရှင်းနည်း ၅ ခု', 'GitHub Actions စသုံးမယ်', 'GitOps ဆိုတာ ဘာလဲ?', 'သောကြာနေ့ ညနေ deploy လုပ်သင့်လား?'],
  },
  releases: {
    name: 'Safe releases', theme: 'devops', pattern: 'gradient', motions: ['canary', 'bluegreen', 'rollback', 'gitops'], templates: ['Canary or blue-green?'],
    examples: [
      card('Canary or blue-green', 'Two ways to release without downtime.', `## ဘယ်ဟာ ရွေးမလဲ\n\n${block('compare', 'Canary:', '- User အနည်းငယ် အရင်', '- တဖြည်းဖြည်း တိုး', 'Blue-green:', '- နှစ်ခု ပြိုင်ထား', '- တစ်ခါတည်း ပြောင်း')}`),
      card('Before a release', 'Each point gets a tick.', `## Release မလုပ်ခင်\n\n${block('checklist', '- [x] Test အားလုံး အောင်', '- [x] Rollback နည်း သိ', '- [x] Dashboard ဖွင့်ထား', '- [ ] သောကြာနေ့ မဟုတ်')}`),
      card('A canary, step by step', 'More and more users.', `## Canary အဆင့်ဆင့်\n\n${block('process', ':users: 10%: စမ်းကြည့်', ':gauge: Check: error ကြည့်', ':users: 50%: တိုး', ':check: 100%: အားလုံး')}`),
    ],
    ideas: ['Downtime မရှိဘဲ ဘယ်လို deploy လုပ်လဲ?', 'Rollback ကို ဘယ်အချိန် လုပ်မလဲ?', 'Feature flag ဆိုတာ ဘာလဲ?', 'Database migration ကို ဘေးကင်းအောင်'],
  },
  docker: {
    name: 'Docker', theme: 'docker', pattern: 'grid', motions: ['container', 'layers', 'virtualmachines', 'devopsengineer typing'], templates: ['Docker: image and container'],
    examples: [
      card('A small Dockerfile', 'Copy the package files first, so that Docker can use its cache.', `## Dockerfile\n\n${code('dockerfile', '3-4', 'FROM node:24-alpine', 'WORKDIR /app', 'COPY package*.json ./', 'RUN npm ci --omit=dev', 'COPY . .', 'USER node', 'CMD ["node", "server.js"]')}`),
      card('Build and run', 'Two commands to remember.', `## Image ဆောက်ပြီး run မယ်\n\n${code('bash', '', 'docker build -t shop:1.0 .', 'docker run -d -p 8080:3000 shop:1.0', 'docker ps')}`),
      card('Container or virtual machine', 'What each one has inside.', `## Container နဲ့ VM\n\n${block('compare', 'Container:', '- Kernel မျှသုံး', '- စက္ကန့်ပိုင်းနဲ့ စ', 'VM:', '- OS အပြည့်ပါ', '- ပိုသီးခြား')}`),
      card('A Docker quiz', 'A question with a timer.', block('quiz', 'question: Container ဖျက်ရင် data ဘယ်လို ကျန်မလဲ?', '- Image', '- [x] Volume', '- Port', 'time: 4', 'answer: Volume က container အပြင်မှာ ရှိပါတယ်')),
    ],
    ideas: ['Docker image ကို သေးအောင် လုပ်နည်း', 'CMD နဲ့ ENTRYPOINT ဘာကွာလဲ?', 'Volume ဆိုတာ ဘာလဲ?', '“ငါ့စက်မှာတော့ အလုပ်လုပ်တယ်” ပြဿနာ', 'Multi-stage build'],
  },
  kubernetes: {
    name: 'Kubernetes', theme: 'kubernetes', pattern: 'circuit', motions: ['cluster', 'scaling', 'balancer', 'gitops'], templates: ['Kubernetes: it heals itself'],
    examples: [
      card('A Deployment', 'You say how many, and Kubernetes keeps that many.', `## Pod ၃ ခု အမြဲ ရှိစေချင်တယ်\n\n${code('yaml', '5,12', 'apiVersion: apps/v1', 'kind: Deployment', 'metadata: { name: shop }', 'spec:', '  replicas: 3', '  selector:', '    matchLabels: { app: shop }', '  template:', '    metadata: { labels: { app: shop } }', '    spec:', '      containers:', '        - { name: shop, image: shop:1.0 }')}`),
      card('When a pod does not start', 'The commands to look with, in this order.', `## Pod မတက်ရင် ဒီလို ကြည့်ပါ\n\n${code('bash', '', 'kubectl get pods', 'kubectl describe pod shop-1', 'kubectl logs shop-1 --previous', 'kubectl get events')}`),
      card('Words of Kubernetes', 'A table that people can save.', '## Kubernetes စကားလုံးများ\n\n| စကားလုံး | အဓိပ္ပာယ် |\n|---|---|\n| Pod | {green:Container အိမ်} |\n| Node | {blue:စက်တစ်လုံး} |\n| Service | {orange:မပြောင်းတဲ့ လိပ်စာ} |\n| Ingress | {purple:အပြင်ဝင်ပေါက်} |'),
      card('A Kubernetes quiz', 'A question with a timer.', block('quiz', 'question: Pod တစ်ခု သေသွားရင် ဘာဖြစ်မလဲ?', '- App ရပ်သွား', '- [x] အသစ် ပြန်လုပ်ပေး', '- လူခေါ်ရ', 'time: 4', 'answer: Deployment က အရေအတွက်ကို ထိန်းထားပါတယ်')),
    ],
    ideas: ['Kubernetes ကို သင်္ဘောနဲ့ နှိုင်းကြည့်မယ်', 'CrashLoopBackOff ဖြစ်ရင် ဘာလုပ်မလဲ?', 'Requests နဲ့ Limits', 'Project တိုင်း Kubernetes လိုလား?', 'Pod, Deployment, Service', 'Helm ဆိုတာ ဘာလဲ?'],
  },
  iac: {
    name: 'Infrastructure as code', theme: 'terraform', pattern: 'diagonal', motions: ['iac', 'automation', 'config', 'platformengineer typing'], templates: ['Infrastructure as code'],
    examples: [
      card('Terraform', 'A bucket, written down.', `## Bucket တစ်ခုကို code နဲ့\n\n${code('hcl', '1-3', 'resource "aws_s3_bucket" "photos" {', '  bucket = "my-shop-photos"', '}')}`),
      card('Ansible', 'The same for every server.', `## Server အားလုံးမှာ nginx\n\n${code('yaml', '1,3-7', '- hosts: web', '  become: true', '  tasks:', '    - name: Install nginx', '      ansible.builtin.apt:', '        name: nginx', '        state: present')}`),
      card('Plan before apply', 'Look first, then change.', `## Terraform သုံးပုံ\n\n${block('process', ':code: Write: ရေး', ':eye: Plan: ဘာပြောင်းမလဲ ကြည့်', ':users: Review: အဖွဲ့နဲ့ စစ်', ':check: Apply: တကယ် ပြောင်း')}`),
    ],
    ideas: ['Console မှာ နှိပ်တာ ဘာလို့ မကောင်းလဲ?', 'Terraform state ဆိုတာ ဘာလဲ?', 'Terraform နဲ့ Ansible ဘာကွာလဲ?', 'Drift ဆိုတာ ဘာလဲ?', 'Module ရေးနည်း'],
  },
  cloud: {
    name: 'Cloud', theme: 'cloud', pattern: 'dots', motions: ['cloud', 'scaling', 'balancer', 'failover'], templates: ['Cloud: how a site stays up'],
    examples: [
      card('IaaS, PaaS and SaaS', 'What you do and what they do.', '## Cloud သုံးမျိုး\n\n| အမျိုးအစား | ကိုယ်လုပ်ရတာ |\n|---|---|\n| IaaS | {orange:OS ကနေ app အထိ} |\n| PaaS | {blue:App ပဲ} |\n| SaaS | {green:သုံးရုံပဲ} |'),
      card('Pay less', 'Points that nearly every team can check.', `## Cloud bill လျှော့နည်း\n\n${block('checklist', '- [x] မသုံးတဲ့ disk ဖျက်', '- [x] Server အရွယ် ပြန်ညှိ', '- [x] Budget alert ထား', '- [ ] ညဘက် dev ပိတ်')}`),
      card('How users reach it', 'A diagram with arrows.', `## App တစ်ခုရဲ့ ပုံစံ\n\n${block('motion', 'people: User -> balancer: Load balancer', 'balancer: Load balancer -> server: App', 'server: App -> database: Database')}`),
    ],
    ideas: ['Region နဲ့ Zone ဘာကွာလဲ?', 'Cloud bill ဘာလို့ များလဲ?', 'Serverless ဆိုတာ server မရှိတာလား?', 'AWS, Azure, Google Cloud ဘယ်ဟာ စလေ့လာမလဲ?', 'Load balancer က ဘာလုပ်ပေးလဲ?'],
  },
  linux: {
    name: 'Linux and system engineering', theme: 'linux', pattern: 'plain', motions: ['boot', 'sysadmin', 'virtualmachines', 'sysadmin fixing server'], templates: ['Linux: when a server is slow'],
    examples: [
      card('A slow server', 'What to look at first.', `## Server နှေးနေရင်\n\n${code('bash', '', 'uptime      # load', 'free -h     # memory', 'df -h       # disk space', 'ss -tulpn   # open ports', 'journalctl -u nginx -n 20')}`),
      card('A systemd service', 'Your app starts again by itself.', `## App ကို service လုပ်မယ်\n\n${code('ini', '4-5', '[Service]', 'User=shop', 'ExecStart=/usr/bin/node /srv/app.js', 'Restart=always', 'RestartSec=3', '', '[Install]', 'WantedBy=multi-user.target')}`),
      card('File permissions', 'Numbers and their meaning.', '## chmod နံပါတ်များ\n\n| နံပါတ် | အဓိပ္ပာယ် |\n|---|---|\n| 755 | {green:ပိုင်ရှင်ပဲ ပြင်နိုင်} |\n| 644 | {blue:အားလုံး ဖတ်နိုင်} |\n| 600 | {orange:ပိုင်ရှင် တစ်ယောက်ပဲ} |\n| 777 | {red:မသုံးပါနဲ့} |'),
      card('A Linux quiz', 'A question with a timer.', block('quiz', 'question: Disk နေရာ ဘယ်လောက်ကျန်လဲ ကြည့်ချင်ရင်?', '- top', '- [x] df -h', '- free -h', 'time: 4', 'answer: free က memory အတွက်ပါ')),
    ],
    ideas: ['System engineer ဘာလုပ်လဲ?', 'နေ့တိုင်းသုံး Linux command ၁၀ ခု', 'Load average ကို ဘယ်လို ဖတ်မလဲ?', 'chmod 777 ဘာလို့ အန္တရာယ်ရှိလဲ?', 'Server တက်လာပုံ အဆင့်ဆင့်', 'Cron job ရေးနည်း'],
  },
  network: {
    name: 'Networking', theme: 'ocean', pattern: 'circuit', motions: ['dns', 'network', 'firewall', 'sysadmin plugging cable'], templates: ['DNS: from a name to a number'],
    examples: [
      card('Who asks whom', 'The way of a DNS question.', `## DNS မေးပုံ\n\n${block('sequence', 'Browser -> Resolver: shop.com?', 'Resolver -> DNS server: shop.com?', 'DNS server -> Resolver: 203.0.113.10', 'Resolver -> Browser: 203.0.113.10')}`),
      card('Ports to know', 'A table that people can save.', '## သိထားသင့်တဲ့ port များ\n\n| Port | ဘာအတွက်လဲ |\n|---|---|\n| 22 | {blue:SSH} |\n| 80 | {orange:HTTP} |\n| 443 | {green:HTTPS} |\n| 5432 | {purple:PostgreSQL} |'),
      card('nginx in front of an app', 'A reverse proxy.', `## Reverse proxy\n\n${code('nginx', '5', 'server {', '  listen 80;', '  server_name shop.example.com;', '  location / {', '    proxy_pass http://127.0.0.1:3000;', '  }', '}')}`),
      card('“The site does not open”', 'Check from the bottom to the top.', `## Site မဖွင့်ရင် စစ်ပုံ\n\n${block('process', ':cable: ping: စက် ရောက်လား', ':world: dig: DNS မှန်လား', ':plug: nc: port ဖွင့်လား', ':browser: curl: ဘာပြန်လာလဲ')}`),
    ],
    ideas: ['DNS ပြောင်းတာ ဘာလို့ ကြာလဲ?', 'TCP နဲ့ UDP ဘာကွာလဲ?', 'Reverse proxy ဆိုတာ ဘာလဲ?', 'Subnet ကို လွယ်လွယ် နားလည်မယ်', 'HTTPS ဘယ်လို အလုပ်လုပ်လဲ?'],
  },
  observability: {
    name: 'Monitoring and observability', theme: 'observability', pattern: 'grid', motions: ['monitoring', 'tracing', 'logs', 'sreengineer watching dashboard'], templates: ['Logs, metrics and traces'],
    examples: [
      card('Three kinds of signals', 'What each one tells you.', '## Observability သုံးမျိုး\n\n- :gauge: **Metrics**: ဘာဖြစ်နေလဲ\n- :logs: **Logs**: ဘာလို့ ဖြစ်လဲ\n- :trace: **Traces**: ဘယ်နေရာမှာ ဖြစ်လဲ'),
      card('An alert rule for Prometheus', 'Only when it goes on for 10 minutes.', `## Alert rule\n\n${code('yaml', '3-4', '- alert: HighErrorRate', '  expr: |', '    job:errors:ratio_rate5m > 0.05', '  for: 10m', '  labels: { severity: page }')}`),
      card('The four golden signals', 'What to watch for any service.', '## Golden signals ၄ ခု\n\n- :clock: Latency: ဘယ်လောက် ကြာလဲ\n- :users: Traffic: ဘယ်လောက် သုံးလဲ\n- :warning: Errors: ဘယ်လောက် မှားလဲ\n- :gauge: Saturation: ဘယ်လောက် ပြည့်နေလဲ'),
      card('A good or a bad alert', 'Wake people only when they must act.', `## ဘယ် alert က ကောင်းလဲ\n\n${block('compare', 'မကောင်း:', '- CPU 80%', '- ဘာလုပ်ရမလဲ မသိ', 'ကောင်း:', '- User ၅% error ရ', '- Runbook link ပါ')}`),
    ],
    ideas: ['Monitoring နဲ့ Observability ဘာကွာလဲ?', 'Alert များလွန်းရင် ဘာဖြစ်လဲ?', 'Prometheus နဲ့ Grafana စသုံးမယ်', 'p99 latency ဆိုတာ ဘာလဲ?', 'Dashboard ကောင်းတစ်ခု ဘယ်လို လုပ်မလဲ?'],
  },
  sre: {
    name: 'SRE: SLO and error budget', theme: 'observability', pattern: 'lines', motions: ['slo', 'errorbudget', 'sreengineer', 'chaos'], templates: ['SRE: the error budget'],
    examples: [
      card('SLI, SLO and SLA', 'Three words that are often mixed up.', '## SLI, SLO, SLA\n\n| စကားလုံး | အဓိပ္ပာယ် |\n|---|---|\n| SLI | {blue:တိုင်းတာတဲ့ တန်ဖိုး} |\n| SLO | {green:ကိုယ့်ရည်မှန်းချက်} |\n| SLA | {orange:Customer ကို ကတိ} |'),
      card('How much downtime?', 'For 30 days. Correct numbers for your own video.', '## ၃၀ ရက်မှာ ဘယ်လောက် ကျလို့ရလဲ\n\n| SLO | ကျခွင့် |\n|---|---|\n| 99% | {red:၇ နာရီ ၁၂ မိနစ်} |\n| 99.9% | {orange:၄၃ မိနစ်} |\n| 99.99% | {green:၄ မိနစ်} |'),
      card('What the budget decides', 'Release or repair.', `## Error budget နဲ့ ဆုံးဖြတ်မယ်\n\n${block('compare', 'ကျန်သေးတယ်:', '- Feature အသစ် ထုတ်', '- စမ်းသပ်မှု လုပ်', 'ကုန်ပြီ:', '- Release ရပ်', '- တည်ငြိမ်အောင် ပြင်')}`),
      card('An SLO quiz', 'A question with a timer.', block('quiz', 'question: 100% uptime ကို ရည်မှန်းသင့်လား?', '- ရည်မှန်းသင့်တယ်', '- [x] မရည်မှန်းသင့်ဘူး', 'time: 4', 'answer: ကုန်ကျစရိတ် များပြီး ဘာမှ မပြောင်းရဲတော့ပါဘူး')),
    ],
    ideas: ['SRE ဆိုတာ ဘာလဲ?', '99.9% ဆိုတာ ဘယ်လောက်လဲ?', 'Error budget ကို ၁ မိနစ်နဲ့', 'Toil ဆိုတာ ဘာလဲ? ဘယ်လို လျှော့မလဲ?', 'Chaos engineering: တမင် ဖျက်ကြည့်မယ်'],
  },
  incident: {
    name: 'Incidents and on call', theme: 'incident', pattern: 'gradient', motions: ['alert', 'sreengineer pager', 'sreengineer watching dashboard', 'rollback'], templates: ['Incident at 2 AM', 'Postmortem without blame'],
    examples: [
      card('First stop the pain', 'The order during an incident.', `## Incident ဖြစ်ရင်\n\n${block('process', ':siren: Detect: သိ', ':users: Assign: တာဝန်ခွဲ', ':undo: Mitigate: အရင် သက်သာအောင်', ':search: Fix: အကြောင်းရင်း ရှာ')}`),
      card('A timeline', 'Write the hour without a colon.', `## ဘာဖြစ်ခဲ့လဲ\n\n${block('timeline', '2 AM: Alert ဝင်', '2.05 AM: Dashboard ကြည့်', '2.15 AM: Rollback လုပ်', '2.20 AM: ပြန်ကောင်း')}`),
      card('Two people on a call', 'They do something while they talk.', `## ည ၂ နာရီ\n\n${block('dialogue', 'sre ဆုဆု (surprised, answering pager): Checkout မှာ error တွေ တက်နေတယ်!', 'devops engineer ကိုကို (typing): ငါ rollback လုပ်နေပြီ', 'sre ဆုဆု (happy, watching dashboard): Error ကျသွားပြီ')}`),
      card('How bad is it?', 'Levels that everyone knows before it happens.', '## Severity အဆင့်များ\n\n| အဆင့် | ဥပမာ |\n|---|---|\n| SEV1 | {red:အားလုံး သုံးမရ} |\n| SEV2 | {orange:တချို့ သုံးမရ} |\n| SEV3 | {blue:နည်းနည်း နှေး} |'),
    ],
    ideas: ['On call ည ပထမဆုံးအကြိမ်', 'Postmortem ဘယ်လို ရေးမလဲ?', 'Incident commander က ဘာလုပ်လဲ?', 'Runbook ကောင်းတစ်ခုမှာ ဘာပါလဲ?', 'Production ဖျက်မိတုန်းက သင်ခန်းစာ'],
  },
  platform: {
    name: 'Platform engineering', theme: 'platform', pattern: 'grid', motions: ['selfservice', 'platformengineer', 'platformengineer building platform', 'automation'], templates: ['Platform engineering: the golden path'],
    examples: [
      card('With and without a platform', 'What a developer feels.', `## Platform ရှိတော့ ဘာကွာလဲ\n\n${block('compare', 'မရှိခင်:', '- Ticket တင်ပြီး စောင့်', '- Team တိုင်း မတူ', 'ရှိတော့:', '- ကိုယ်တိုင် နှိပ်ယူ', '- လမ်းကြောင်း တစ်ခုတည်း')}`),
      card('A new service', 'The task goes from one to the next.', `## Service အသစ် တောင်းရင်\n\n${block('lanes', 'Developer: Portal မှာ နှိပ်', 'Platform: Repo နဲ့ CI ဆောက်', 'Platform: Monitoring ချိတ်', 'Developer: Code ရေး')}`),
      card('A platform is a product', 'The work of the platform team.', `## Platform team board\n\n${block('kanban', 'To do:', '- Preview environment', '- Cost report', 'Doing:', '- Service template', 'Done:', '- Login', '- Logs')}`),
    ],
    ideas: ['Platform engineering ဆိုတာ ဘာလဲ?', 'Golden path ဆိုတာ ဘာလဲ?', 'Internal developer portal ဘာလို့ လိုလဲ?', 'Platform ကို product လို ဆောက်ပါ', 'Company သေးသေးမှာ platform team လိုလား?'],
  },
  security: {
    name: 'DevSecOps and backups', theme: 'black', pattern: 'binary', motions: ['vault', 'backups', 'shield', 'sysadmin watching dashboard'], templates: ['Backups: 3-2-1'],
    examples: [
      card('Secrets do not belong in Git', 'Where they should be.', `## Password ကို ဘယ်မှာ ထားမလဲ\n\n${block('compare', 'မလုပ်နဲ့:', '- Code ထဲ ရေး', '- Chat မှာ ပို့', 'လုပ်ပါ:', '- Secret manager သုံး', '- ပုံမှန် လဲ')}`),
      card('Security in the pipeline', 'Early is cheaper.', `## Pipeline ထဲက security\n\n${block('process', ':key: Secret scan: password ပါလား', ':package: Dependency: အားနည်းချက် ရှိလား', ':container: Image scan: စစ်', ':shield: Deploy: စိတ်ချ')}`),
      card('A new Linux server', 'Do this on the first day.', `## Server အသစ် လုံခြုံအောင်\n\n${block('checklist', '- [x] Update လုပ်', '- [x] SSH key ပဲ သုံး', '- [x] Firewall ဖွင့်', '- [ ] Backup စမ်းပြန်ယူ')}`),
    ],
    ideas: ['Git ထဲ password ပါသွားရင် ဘာလုပ်မလဲ?', 'Backup ရှိပေမယ့် ပြန်ယူလို့ မရဘူး?', 'Least privilege ဆိုတာ ဘာလဲ?', 'SSH ကို လုံခြုံအောင် ၅ ချက်', '3-2-1 backup စည်းမျဉ်း'],
  },
};

// People and systems in one picture, joined by arrows.
export const DEVOPS_FLOWS = [
  card('From the desk to production', 'Someone works, then the machines go on.', `## Code ကနေ Production အထိ\n\n${block('motion', 'developer typing: Code -> pipeline: CI/CD', 'pipeline: CI/CD -> cluster: Kubernetes')}`),
  card('An alert wakes the on-call engineer', 'The flow of an incident.', `## Alert တက်လာရင်\n\n${block('motion', 'monitoring: Monitoring -> alert: Alert', 'alert: Alert -> sre answering pager: On call', 'sre answering pager: On call -> rollback: Rollback')}`),
  card('A release by hand', 'The engineer presses the button, and few users see it first.', `## Release ထုတ်မယ်\n\n${block('motion', 'devops engineer deploying: Deploy -> canary: 10% အရင်', 'canary: 10% အရင် -> sre watching dashboard: စောင့်ကြည့်')}`),
  card('The platform team helps developers', 'What one team builds, the other uses.', `## Platform ဘယ်လို ကူညီလဲ\n\n${block('motion', 'platform engineer building platform: Platform -> selfservice: Portal', 'selfservice: Portal <-> developer typing: Developer')}`),
  card('A server is repaired', 'The system engineer goes to the server room.', `## Server ပျက်သွားရင်\n\n${block('motion', 'alert: Alert -> sysadmin fixing server: ပြင်', 'sysadmin fixing server: ပြင် -> sysadmin plugging cable: ကြိုးတပ်', 'sysadmin plugging cable: ကြိုးတပ် -> boot: ပြန်တက်')}`),
  card('A dialogue at work', 'Write the action in brackets, after the feeling.', `## Team ထဲမှာ\n\n${block('dialogue', 'platform engineer အောင်အောင် (building platform): Template အသစ် ရပြီ', 'devops engineer ကိုကို (deploying): ချက်ချင်း စမ်းလိုက်မယ်', 'sysadmin ဦးမင်း (happy, fixing server): Server လည်း အဆင်သင့်ပဲ')}`),
  card('The team', 'Four characters. Each one also speaks in a dialogue.', `## Ops team ကို မိတ်ဆက်မယ်\n\n${block('motion', 'devops engineer: DevOps', 'sre engineer: SRE', 'platform engineer: Platform', 'sysadmin: System')}`),
];
export const DEVOPS_EXAMPLES = [...DEVOPS_FLOWS, ...Object.values(DEVOPS_TOPICS).flatMap((t) => t.examples)];
