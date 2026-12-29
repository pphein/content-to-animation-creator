// The Software part of the format guide. Each topic has a theme, moving drawings,
// examples to insert, ideas for videos and the names of its templates.
const code = (lang, marks, ...lines) => `\`\`\`${lang}${marks && ` {${marks}}`}\n${lines.join('\n')}\n\`\`\``;
const block = (name, ...lines) => `\`\`\`${name}\n${lines.join('\n')}\n\`\`\``;
const card = (title, note, text) => ({ title, note, text });

export const TOPICS = {
  go: {
    name: 'Go', theme: 'go', pattern: 'dots', motions: ['goroutines', 'channel', 'compiler', 'api'], templates: ['Go: goroutines'],
    examples: [
      card('Goroutine and channel', 'go starts a function that runs at the same time. A channel brings the result back.', `## Goroutine နဲ့ Channel\n\n${code('go', '2,3,4', 'func main() {', '  ch := make(chan string)', '  go func() { ch <- "Hi" }()', '  fmt.Println(<-ch)', '}')}`),
      card('Errors are values', 'Go returns an error like any other value, and you check it at once.', `## Error ကို ချက်ချင်း စစ်ပါ\n\n${code('go', '1,2-4,5', 'f, err := os.Open("a.txt")', 'if err != nil {', '  return err', '}', 'defer f.Close()')}`),
      card('A Go quiz', 'A question with a timer.', block('quiz', 'question: Goroutine စဖို့ ဘယ် keyword သုံးလဲ?', '- async', '- [x] go', '- thread', 'time: 4', 'answer: go sayHello() လို့ ရေးရုံပါပဲ')),
      card('Workflow: a Go program', 'From an empty folder to one file that runs.', `## Go program တစ်ခု လုပ်ပုံ\n\n${block('process', ':folder: go mod init: project စမယ်', ':play: go run: စမ်း run မယ်', ':check: go test: စစ်မယ်', ':package: go build: file တစ်ခုတည်း ရမယ်')}`),
    ],
    ideas: ['Goroutine နဲ့ Thread ဘာကွာလဲ?', 'Go မှာ try/catch ဘာလို့ မရှိတာလဲ?', 'Slice နဲ့ Array ဘာကွာလဲ?', 'Interface ကို ၁ မိနစ်နဲ့ နားလည်မယ်', 'Go က ဘာလို့ မြန်တာလဲ?', 'defer ကို ဘယ်တော့ သုံးမလဲ?'],
  },
  php: {
    name: 'PHP', theme: 'php', pattern: 'dots', motions: ['rendering', 'server', 'database', 'orm'], templates: ['PHP: how a page is made'],
    examples: [
      card('A function with types', 'PHP checks the types of what goes in and out.', `## Type ပါတဲ့ function\n\n${code('php', '1-3,5', 'function hi(string $name): string {', '  return "Hello, $name";', '}', '', 'echo hi("Su");')}`),
      card('A safe query', 'Values are sent apart from the SQL, so nobody can change the query.', `## SQL injection ကို ကာကွယ်မယ်\n@theme crimson\n\n${code('php', '1-3,4,5', '$q = $pdo->prepare(', "  'SELECT * FROM users WHERE id = ?'", ');', '$q->execute([$id]);', '$user = $q->fetch();')}`),
      card('A PHP quiz', 'A question with a timer.', block('quiz', 'question: "5" === 5 ရဲ့ အဖြေက?', '- true', '- [x] false', '- error', 'time: 4', 'answer: === က type ကိုပါ စစ်ပါတယ်')),
      card('Workflow: a PHP request', 'What happens between the click and the page.', `## PHP page တစ်ခု ရလာပုံ\n\n${block('process', ':browser: Browser: request ပို့', ':server: Web server: PHP ဆီ လွှဲ', ':code: PHP: code ကို run', ':file: HTML: browser ဆီ ပြန်')}`),
    ],
    ideas: ['PHP က ၂ ခု = နဲ့ ၃ ခု = ဘာကွာလဲ?', 'Composer ဆိုတာ ဘာလဲ?', 'Session နဲ့ Cookie ဘာကွာလဲ?', 'Password ကို ဘယ်လို သိမ်းမလဲ?', 'PHP က သေပြီလား?', 'include နဲ့ require ဘာကွာလဲ?'],
  },
  laravel: {
    name: 'Laravel (PHP)', theme: 'laravel', pattern: 'gradient', motions: ['mvc', 'middleware', 'orm', 'queue'], templates: ['Laravel: from route to page'],
    examples: [
      card('Route and controller', 'The route gives the request to a method of a controller.', `## Route နဲ့ Controller\n\n${code('php', '1-4,6-10', 'Route::get(', "  '/posts',", "  [PostController::class, 'index']", ');', '', 'public function index() {', '  $posts = Post::latest()->get();', "  return view('posts',", "    ['posts' => $posts]);", '}')}`),
      card('Check a form', 'validate stops wrong data before it is saved.', `## Form ကို စစ်မယ်\n\n${code('php', '1-4,5', '$data = $request->validate([', "  'title' => 'required|max:100',", "  'body' => 'required',", ']);', 'Post::create($data);')}`),
      card('Artisan commands', 'Commands that make files for you.', `## Artisan command များ\n\n${code('sh', '1,2,3', 'php artisan make:model Post -mc', 'php artisan migrate', 'php artisan serve')}`),
      card('Workflow: a new feature', 'The order of the work in Laravel.', `## Feature အသစ် တစ်ခု\n\n${block('process', ':route: Route: လမ်းကြောင်း သတ်မှတ်', ':code: Controller: အလုပ် ခွဲဝေ', ':database: Model: data ယူ', ':browser: View: page ပြ')}`),
    ],
    ideas: ['MVC ကို ၁ မိနစ်နဲ့ နားလည်မယ်', 'Eloquent ဆိုတာ ဘာလဲ?', 'N+1 query ပြဿနာ', 'Middleware က ဘာလုပ်ပေးလဲ?', 'Queue ကို ဘယ်တော့ သုံးမလဲ?', 'Laravel စလေ့လာဖို့ roadmap'],
  },
  goravel: {
    name: 'Goravel (Laravel style in Go)', theme: 'go', pattern: 'gradient', motions: ['mvc', 'goroutines', 'middleware', 'orm'], templates: ['Goravel: Laravel style in Go'],
    examples: [
      card('A Goravel route', 'Goravel is a Go framework with the folders and ideas of Laravel. Details can differ in your version.', `## Goravel မှာ route ရေးပုံ\n\n${code('go', '1-3,4-7', 'facades.Route().Get("/hi",', '  func(ctx http.Context) http.Response {', '    return ctx.Response().Success().', '      Json(http.Json{', '        "message": "Hello",', '      })', '  })')}`),
      card('Laravel and Goravel', 'Two sides, point by point.', `## ဘာတူ၊ ဘာကွာလဲ\n\n${block('compare', 'Laravel:', '- PHP', '- Eloquent ORM', '- php artisan', 'Goravel:', '- Go', '- Orm facade', '- go run . artisan')}`),
      card('Which one?', 'Ask people to choose in the comments.', block('poll', 'question: Backend အတွက် ဘာရွေးမလဲ?', '- Laravel (PHP)', '- Goravel (Go)', 'note: Comment မှာ အကြောင်းပြချက် ရေးပါ')),
    ],
    ideas: ['Laravel သိရင် Goravel ကို ဘယ်လောက်မြန်မြန် တတ်မလဲ?', 'PHP developer တစ်ယောက် Go စလေ့လာတဲ့အခါ', 'Laravel နဲ့ Goravel folder တွေ နှိုင်းကြည့်မယ်', 'Go နဲ့ web framework လိုသလား?'],
  },
  javascript: {
    name: 'JavaScript', theme: 'javascript', pattern: 'plain', motions: ['eventloop', 'promise', 'stack', 'loop'], templates: ['JavaScript: the event loop'],
    examples: [
      card('map and filter', 'A new array is made. The old one stays the same.', `## map နဲ့ filter\n\n${code('js', '1,2,3', 'const n = [1, 2, 3, 4];', 'const even = n.filter(x => x % 2 === 0);', 'const big = n.map(x => x * 10);')}`),
      card('async and await', 'await waits for the answer, and the page stays usable.', `## async / await\n\n${code('js', '1,2,3-4', 'async function load(url) {', '  const res = await fetch(url);', '  if (!res.ok) throw new Error();', '  return res.json();', '}')}`),
      card('What is printed?', 'A question about the order. The answer comes after the timer.', `## ဘယ်အစဉ်နဲ့ ထွက်မလဲ?\n\n${code('js', '', "console.log('A');", "setTimeout(() => console.log('B'));", "Promise.resolve()", "  .then(() => console.log('C'));", "console.log('D');")}\n\n---\n\n${block('quiz', 'question: ဘယ်အစဉ်နဲ့ ထွက်မလဲ?', '- A B C D', '- [x] A D C B', '- A D B C', 'time: 5', 'answer: Promise က setTimeout ထက် အရင် run ပါတယ်')}`),
      card('let, const and var', 'A table that people can save.', '## let, const, var\n\n| Keyword | ပြန်ပြင်လို့ရ | Scope |\n|---|---|---|\n| const | :x: | block |\n| let | :check: | block |\n| var | :check: | function |'),
    ],
    ideas: ['== နဲ့ === ဘာကွာလဲ?', 'Closure ကို လွယ်လွယ် ရှင်းပြမယ်', 'Event loop ဘယ်လို အလုပ်လုပ်လဲ?', 'this က ဘာကို ညွှန်းတာလဲ?', 'Array method ၅ ခု', 'null နဲ့ undefined ဘာကွာလဲ?'],
  },
  typescript: {
    name: 'TypeScript', theme: 'typescript', pattern: 'grid', motions: ['typecheck', 'compiler', 'bug', 'shield'], templates: ['TypeScript: catch bugs early'],
    examples: [
      card('Describe an object', 'The ? means that it can be left out.', `## Type သတ်မှတ်မယ်\n\n${code('ts', '1-5,7', 'type User = {', '  id: number;', '  name: string;', '  email?: string;', '};', '', "const u: User = { id: 1, name: 'Su' };")}`),
      card('One of a few values', 'The editor shows an error for any other word.', `## Union type\n\n${code('ts', '1,3,4', "type Status = 'open' | 'done';", '', "let s: Status = 'open';", "s = 'dnoe'; // Error")}`),
      card('JavaScript and TypeScript', 'Two sides, point by point.', `## ဘာကွာလဲ\n\n${block('compare', 'JavaScript:', '- Type မလို', '- Run မှ အမှား သိ', '- တိုက်ရိုက် run', 'TypeScript:', '- Type ပါ', '- ရေးရင်း အမှား သိ', '- JS ပြောင်းပြီး run')}`),
      card('Workflow: from TS to JS', 'The types are checked, then removed.', `## TypeScript အလုပ်လုပ်ပုံ\n\n${block('process', ':pencil: Write: .ts ရေး', ':search: Check: type စစ်', ':code: Compile: .js ထုတ်', ':play: Run: browser နဲ့ Node.js')}`),
    ],
    ideas: ['TypeScript ဘာလို့ သုံးသင့်လဲ?', 'type နဲ့ interface ဘာကွာလဲ?', 'any ကို ဘာလို့ ရှောင်သင့်လဲ?', 'Generics ကို လွယ်လွယ် နားလည်မယ်', 'JavaScript project ကို TypeScript ပြောင်းမယ်'],
  },
  react: {
    name: 'React', theme: 'react', pattern: 'dots', motions: ['components', 'virtualdom', 'reactive', 'loop'], templates: ['React: state and render'],
    examples: [
      card('State', 'When the state changes, React draws the component again.', `## useState\n\n${code('jsx', '2,4-6', 'function Counter() {', '  const [n, setN] = useState(0);', '  return (', '    <button onClick={() => setN(n + 1)}>', '      {n}', '    </button>', '  );', '}')}`),
      card('A list with keys', 'A key tells React which item is which.', `## key ဘာလို့ လိုလဲ\n\n${code('jsx', '2,3', '<ul>', '  {users.map((u) => (', '    <li key={u.id}>{u.name}</li>', '  ))}', '</ul>')}`),
      card('Wrong and right', 'Never change the state itself.', `## State ကို တိုက်ရိုက် မပြင်ပါနဲ့\n\n${code('diff', '', '- items.push(item);', '- setItems(items);', '+ setItems([...items, item]);')}`),
      card('Workflow: how React draws', 'It goes round each time the state changes.', `## React ရဲ့ စက်ဝန်း\n\n${block('cycle', 'Event: နှိပ်လိုက်', 'State: ပြောင်းသွား', 'Render: ပြန်တွက်', 'Update: page ပြောင်း')}`),
    ],
    ideas: ['Props နဲ့ State ဘာကွာလဲ?', 'useEffect ကို ဘယ်တော့ မသုံးသင့်လဲ?', 'key မှာ index မသုံးသင့်တဲ့ အကြောင်း', 'Component ကို ဘယ်လို ခွဲမလဲ?', 'React စလေ့လာဖို့ roadmap', 'Virtual DOM ဆိုတာ ဘာလဲ?'],
  },
  vue: {
    name: 'Vue', theme: 'vue', pattern: 'gradient', motions: ['reactive', 'binding', 'components', 'virtualdom'], templates: ['Vue: data that updates itself'],
    examples: [
      card('One file, one component', 'The logic and the HTML are in the same file.', `## Vue component\n\n${code('vue', '1-4,6-10', '<script setup>', "import { ref } from 'vue';", 'const n = ref(0);', '</script>', '', '<template>', '  <button @click="n++">', '    {{ n }}', '  </button>', '</template>')}`),
      card('v-model', 'The input and the data always have the same value.', `## v-model\n\n${code('vue', '1,2', '<input v-model="name">', '<p>Hello, {{ name }}</p>')}`),
      card('v-if and v-for', 'A table that people can save.', '## Vue directive များ\n\n| Directive | အလုပ် |\n|---|---|\n| v-if | ပြ / မပြ |\n| v-for | List ပြ |\n| v-model | Input ချိတ် |\n| @click | နှိပ်ရင် လုပ် |'),
      card('Workflow: from ref to page', 'You change only the value.', `## ref ပြောင်းရင် ဘာဖြစ်လဲ\n\n${block('process', ':edit: Change: n.value++', ':bell-ring: Notice: Vue က သိ', ':refresh: Update: page ပြောင်း')}`),
    ],
    ideas: ['ref နဲ့ reactive ဘာကွာလဲ?', 'computed ကို ဘယ်တော့ သုံးမလဲ?', 'v-if နဲ့ v-show ဘာကွာလဲ?', 'Vue နဲ့ React ဘာရွေးမလဲ?', 'Pinia ဆိုတာ ဘာလဲ?'],
  },
  angular: {
    name: 'Angular', theme: 'angular', pattern: 'diagonal', motions: ['inject', 'components', 'binding', 'typecheck'], templates: ['Angular: services and injection'],
    examples: [
      card('A component with a signal', 'A signal is a value that the page follows.', `## Component နဲ့ Signal\n\n${code('ts', '1-7,8-10', '@Component({', "  selector: 'app-counter',", '  template: `', '    <button (click)="add()">', '      {{ n() }}', '    </button>`,', '})', 'export class Counter {', '  n = signal(0);', '  add() { this.n.update(v => v + 1); }', '}')}`),
      card('@for and @if', 'track tells Angular which item is which.', `## Template မှာ @for\n\n${code('html', '1-2,3-5', '@for (u of users(); track u.id) {', '  <li>{{ u.name }}</li>', '} @empty {', '  <li>No users</li>', '}')}`),
      card('Get a service', 'inject brings the service. The component does not make it.', `## Dependency injection\n\n${code('ts', '1,2,5', "@Injectable({ providedIn: 'root' })", 'export class UserService {}', '', 'export class UserList {', '  users = inject(UserService);', '}')}`),
      card('Workflow: parts of an app', 'From the page to the server and back.', `## Angular app တည်ဆောက်ပုံ\n\n${block('process', ':browser: Component: မျက်နှာပြင်', ':plug: Service: အလုပ်လုပ်တဲ့ code', ':api: HttpClient: API ခေါ်', ':server: Server: data ပြန်ပေး')}`),
    ],
    ideas: ['Signal ဆိုတာ ဘာလဲ?', 'Dependency injection ကို လွယ်လွယ် နားလည်မယ်', 'Angular က ဘယ်လို project နဲ့ ကိုက်လဲ?', 'Component နဲ့ Service ဘာကွာလဲ?', 'Angular CLI command ၅ ခု'],
  },
  nodejs: {
    name: 'Node.js', theme: 'nodejs', pattern: 'circuit', motions: ['eventloop', 'server', 'package', 'terminal'], templates: ['Node.js: a small server'],
    examples: [
      card('A small server', 'No framework is needed for a first server.', `## ပထမဆုံး server\n\n${code('js', '1,3-5,6', "import http from 'node:http';", '', 'http.createServer((req, res) => {', "  res.end('Hello');", '})', '  .listen(3000);')}`),
      card('Do not block', 'Sync stops every other user until the file is read.', `## Server ကို မပိတ်ဆို့ပါနဲ့\n\n${code('diff', '', "- const d = readFileSync('a.txt');", "+ const d = await readFile('a.txt');")}`),
      card('npm commands', 'Three commands for every project.', `## npm command များ\n\n${code('sh', '1,2,3', 'npm init -y', 'npm install express', 'npm run dev')}`),
      card('Workflow: a request', 'One thread serves many people.', `## Request တစ်ခု ရောက်လာရင်\n\n${block('process', ':user: Request: ရောက်လာ', ':refresh: Event loop: လက်ခံ', ':database: I/O: နောက်ကွယ်မှာ လုပ်', ':check: Callback: အဖြေ ပြန်')}`),
    ],
    ideas: ['Node.js ဆိုတာ ဘာလဲ?', 'Thread တစ်ခုတည်းနဲ့ ဘယ်လို မြန်တာလဲ?', 'package.json ကို နားလည်မယ်', 'require နဲ့ import ဘာကွာလဲ?', '.env file ကို ဘာလို့ သုံးလဲ?'],
  },
  python: {
    name: 'Python', theme: 'python', pattern: 'notebook', motions: ['indent', 'loop', 'chart', 'robot'], templates: ['Python: first steps'],
    examples: [
      card('Spaces have a meaning', 'The lines that are moved in belong together.', `## Indentation\n\n${code('py', '1,2-3,4', 'for n in range(3):', '    if n > 0:', '        print(n)', 'print("Done")')}`),
      card('A list in one line', 'The same as a loop with append, but shorter.', `## List comprehension\n\n${code('py', '1-3,5', 'squares = []', 'for n in range(5):', '    squares.append(n * n)', '', 'squares = [n * n for n in range(5)]')}`),
      card('A Python quiz', 'A question with a timer.', block('quiz', 'question: "Hi" * 3 ရဲ့ အဖြေက?', '- Error', '- [x] HiHiHi', '- Hi3', 'time: 4', 'answer: String ကို ဂဏန်းနဲ့ မြှောက်ရင် ထပ်သွားပါတယ်')),
      card('Workflow: a new project', 'A virtual environment keeps the packages of each project apart.', `## Python project စမယ်\n\n${code('sh', '1,2,3', 'python3 -m venv .venv', 'source .venv/bin/activate', 'pip install requests')}`),
    ],
    ideas: ['Python ကို ဘာတွေမှာ သုံးလဲ?', 'List နဲ့ Tuple ဘာကွာလဲ?', 'venv ဘာလို့ လိုလဲ?', 'is နဲ့ == ဘာကွာလဲ?', 'Python နဲ့ အလုပ်ပျင်းတွေကို automate လုပ်မယ်', 'Beginner အမှား ၅ ခု'],
  },
  web: {
    name: 'Web applications', theme: 'ocean', pattern: 'grid', motions: ['responsive', 'api', 'middleware', 'cache'], templates: ['Web app: behind a login'],
    examples: [
      card('A login, step by step', 'Who sends what, and in which order.', `## Login လုပ်တဲ့အခါ\n\n${block('sequence', 'Browser -> Server: email, password', 'Server -> Database: find user', 'Database -> Server: user', 'Server -> Browser: cookie')}`),
      card('Front end and back end', 'Two sides, point by point.', `## Front end နဲ့ Back end\n\n${block('compare', 'Front end:', '- မြင်ရတဲ့ အပိုင်း', '- HTML, CSS, JS', 'Back end:', '- နောက်ကွယ် အပိုင်း', '- Server, Database')}`),
      card('Status codes', 'A table that people can save.', '## Status code များ\n\n| Code | အဓိပ္ပာယ် |\n|---|---|\n| 200 | {green:အဆင်ပြေ} |\n| 301 | {blue:လိပ်စာ ပြောင်း} |\n| 404 | {orange:ရှာမတွေ့} |\n| 500 | {red:Server အမှား} |'),
      card('Before you go live', 'Each point gets a tick.', `## Website မတင်ခင် စစ်ပါ\n\n${block('checklist', '- [x] HTTPS ဖွင့်', '- [x] Phone မှာ စမ်း', '- [x] ပုံတွေ ချုံ့', '- [ ] Backup ထား')}`),
    ],
    ideas: ['Browser မှာ URL ရိုက်လိုက်ရင် ဘာဖြစ်လဲ?', 'Cookie, Session, JWT', 'REST API ဆိုတာ ဘာလဲ?', 'Cache က website ကို ဘယ်လို မြန်စေလဲ?', 'CORS error ကို နားလည်မယ်', 'Website ဘာလို့ နှေးလဲ?'],
  },
  building: {
    name: 'Building software', theme: 'blueprint', pattern: 'grid', motions: ['lifecycle', 'wireframe', 'codereview', 'pipeline'], templates: ['How software is built'],
    examples: [
      card('The life of software', 'It goes round. After learning comes the next plan.', `## Software တစ်ခုရဲ့ ဘဝ\n\n${block('cycle', 'Plan: ဘာလိုလဲ', 'Design: ပုံဆွဲ', 'Code: ရေး', 'Test: စစ်', 'Ship: ထုတ်')}`),
      card('Who does what', 'The task goes from one team to the next.', `## Feature တစ်ခုရဲ့ ခရီး\n\n${block('lanes', 'Product: လိုအပ်ချက် ရေး', 'Design: ပုံစံ ဆွဲ', 'Developer: Code ရေး', 'QA: စစ်ဆေး', 'Developer: Deploy လုပ်')}`),
      card('A sprint board', 'What is planned, in work and done.', `## Sprint board\n\n${block('kanban', 'To do:', '- Payment page', '- Email', 'Doing:', '- Login', 'Done:', '- Database', '- Design')}`),
      card('Before you merge', 'A list for the code review.', `## Code review မှာ ကြည့်ရန်\n\n${block('checklist', '- [x] နာမည်တွေ ရှင်းလား', '- [x] Test ပါလား', '- [x] Error ကို ကိုင်တွယ်လား', '- [ ] Secret မပါဘူးလား')}`),
      card('Bug to fix', 'From the report to the release.', `## Bug တစ်ခု ပြင်ပုံ\n\n${block('process', ':bug: Report: ပြဿနာ သိ', ':search: Reproduce: ပြန်ဖြစ်အောင် လုပ်', ':wrench: Fix: ပြင်ပြီး test ရေး', ':rocket: Release: ထုတ်')}`),
    ],
    ideas: ['Software တစ်ခု ဘယ်လို ဖြစ်လာလဲ?', 'Agile နဲ့ Waterfall ဘာကွာလဲ?', 'Clean code စည်းမျဉ်း ၅ ခု', 'Technical debt ဆိုတာ ဘာလဲ?', 'Code review ဘာလို့ လုပ်လဲ?', 'Monolith နဲ့ Microservices'],
  },
  blog: {
    name: 'Daily life of an engineer', theme: 'coffee', pattern: 'notebook', motions: ['workday', 'codereview', 'developer typing', 'meeting'], templates: ['A day of a software engineer', 'What I learned today'],
    examples: [
      card('My day', 'Write the hour without a colon, such as 9 AM.', `## ဒီနေ့ ကျွန်တော့်နေ့\n\n${block('timeline', '9 AM: Standup', '10 AM: Code ရေး', '1 PM: Code review', '3 PM: Bug ရှာ', '6 PM: အိမ်ပြန်')}`),
      card('A story from the office', 'Two people talk. Change the names and the words.', `## ရုံးခန်းထဲမှာ\n\n${block('dialogue', 'boss Ko Aung (calm): ဒီ feature က လွယ်ပါတယ်နော်', 'developer Su (surprised): ဘယ်လောက်ကြာမလဲ?', 'boss: ဒီနေ့ညနေ ရမလား', 'developer (crying): ...')}`),
      card('Expected and real', 'What people think and what it is.', `## လူတွေ ထင်တာ နဲ့ တကယ်\n\n${block('compare', 'လူတွေ ထင်တာ:', '- တစ်နေကုန် code ရေး', '- အမြဲ အဖြေ သိ', 'တကယ်တော့:', '- Code ဖတ်၊ meeting တက်', '- Google မှာ ရှာ')}`),
      card('A question for other engineers', 'Ask people to answer in the comments.', block('ask', 'title: မေးပါရစေ', 'question: Bug ရှာမတွေ့ရင် ဘာလုပ်လဲ?', 'answer: ခဏ လမ်းထလျှောက်တယ်')),
    ],
    ideas: ['Software engineer တစ်ယောက်ရဲ့ တစ်နေ့တာ', 'ဒီနေ့ သင်ယူခဲ့တာ', 'ငါ့ရဲ့ အကြီးဆုံး အမှား', 'Junior ဘဝက မေ့မရတဲ့ နေ့', 'Burnout ကို ဘယ်လို ရှောင်လဲ?', 'ကိုယ့် desk setup', 'ပထမဆုံး အလုပ်ရခဲ့ပုံ'],
  },
};
export const SOFTWARE_EXAMPLES = Object.values(TOPICS).flatMap((t) => t.examples);
