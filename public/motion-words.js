// The words inside the moving drawings that someone can replace, in the order in which
// they are written: pipeline "Lint, Test, Ship". Numbers that count are not here.
const sum = ['2 + 3 =', '5'];
export const WORDS = {
  api: ['API'], list: ['A', 'B', 'C'], tree: ['8', '4', '12', '2', '6', '10', '14'], graph: ['A', 'B', 'C', 'D', 'E', 'F'], cpu: ['CPU'],
  branch: ['main', 'feature'], terminal: ['npm start', 'Ready'],
  goroutines: ['main'], channel: ['channel'], eventloop: ['stack', 'loop', 'queue'], promise: ['then', 'catch'], components: ['App', 'Nav', 'List', 'Item', 'state'], virtualdom: ['virtual', 'page'], reactive: ['state'], binding: ['input', 'model', 'Aung', 'Su Su'],
  typecheck: ['string', 'number', '"Su"', '42'], mvc: ['Controller', 'Model', 'View'], middleware: ['log', 'auth', 'csrf'], inject: ['Component', 'Service', 'Fake'], orm: ['users', 'User', 'Su', 'Aung', 'Mya'], lifecycle: ['Plan', 'Design', 'Code', 'Test', 'Ship', 'Learn'],
  pipeline: ['Build', 'Test', 'Deploy'], devops: ['DEV', 'OPS'], rollback: ['v1', 'v2'], cache: ['MISS', 'HIT'], gitops: ['Git', 'sync'], bluegreen: ['blue', 'green'], slo: ['goal 99.9%', 'time'], errorbudget: ['release', 'stop releases'], tracing: ['web', 'api', 'auth', 'db', 'slow'],
  failover: ['primary', 'standby', 'new primary'], selfservice: ['Create', 'Repo', 'CI', 'App', 'Logs'], dns: ['shop.com', 'DNS', '203.0.113.10'], virtualmachines: ['hardware', 'hypervisor', 'VM', 'Linux', 'Win'], boot: ['kernel', 'network', 'sshd', 'nginx', 'server login:'],
  subscribe: ['Subscribe', 'Subscribed'], money: ['$'], live: ['LIVE'], meme: ['NO TESTS', 'IT WORKS'], poll: ['A', 'B'],
  typewriter: ['Once upon a time'], hook: ['?'], clapper: ['SCENE', 'TAKE'], twist: ['?!'], ending: ['The End'],
  teacher: ['2 + 3', '= 5'], developer: ['</>'], athlete: ['7'], football: ['GOAL!'], watchingfootball: ['GOAL'], recordingvideo: ['REC'], goinglive: ['LIVE'], welcoming: ['WELCOME'], hiring: ["WE'RE", 'HIRING'],
  studyinglaptop: sum, studyingcomputer: sum, studyingtablet: sum, studyingphone: sum,
  webinar: ['LIVE'], briefcase: ['$'], countdown: ['3', '2', '1', 'GO!'], coupon: ['20%', 'OFF'], abtest: ['A', 'B'], brand: ['Aa'],
  typing: ['A', 'B', 'C', 'D', 'E'], gaming: ['+10'], thinking: ['?', '!'], pager: ['!'],
  surprised: ['!'], laughing: ['HA'], confused: ['?'], conversation: ['OK!'], classroom: ['A B C'], interview: ['?'],
  blocks: ['A', 'B', 'C'], bank: ['$'], savings: ['$'], invoice: ['$ 95'], store: ['SHUT', 'OPEN'], discount: ['$90', '-50%'], news: ['NEWS'], trophy: ['1'], medal: ['1'],
  footballer: ['10'], goalkeeper: ['1'], footballshirt: ['10'], celebratinggoal: ['GOAL!'], footballgoal: ['GOAL!'], substitution: ['7', '10'], matchclock: ["90'"], varcheck: ['VAR'], offside: ['OFFSIDE'], bestplayer: ['MVP'], club: ['FC'],
};
