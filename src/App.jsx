import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity, ArrowUpRight, Bell, CalendarDays, Check,
  CheckCheck, ChevronDown, ChevronLeft, ChevronRight,
  Command, Download, FileDown, Filter, FolderKanban, LayoutDashboard,
  ListTodo, Menu, Moon, MoreHorizontal, Plus, Search, Settings2, SlidersHorizontal,
  Sparkles, Sun, Target, Upload, X, Zap, BarChart3,
  PanelsTopLeft, CalendarCheck2, BriefcaseBusiness, CircleDot, Trash2,
  Languages, RotateCcw, GripVertical, Timer, Play, Pause, Coffee, RefreshCw, CheckCircle2
} from 'lucide-react';

const STORAGE_KEY = 'nova-tasks-workspace-v1';
const STATUSES = ['todo', 'progress', 'review', 'done'];
const PRIORITIES = ['low', 'medium', 'high'];
const COLORS = ['violet', 'cyan', 'amber', 'rose', 'green'];

const translations = {
  en: {
    overview: 'Overview', projects: 'Projects', board: 'Task board', calendar: 'Calendar', analytics: 'Analytics', settings: 'Settings',
    workspace: 'WORKSPACE', insights: 'INSIGHTS', preferences: 'PREFERENCES', search: 'Search anything...',
    goodMorning: 'Good to see you', subtitle: 'A clear plan makes room for great work. Here’s your workspace at a glance.',
    newTask: 'New task', newProject: 'New project', totalTasks: 'Total tasks', inProgress: 'In progress', completed: 'Completed', activeProjects: 'Active projects',
    completion: 'Completion rate', focusToday: 'Focus for today', viewBoard: 'View board', upcoming: 'Upcoming deadlines', seeCalendar: 'See calendar',
    projectsOverview: 'Project overview', viewProjects: 'All projects', activity: 'Weekly activity', thisWeek: 'This week', priority: 'Priority', due: 'Due', status: 'Status',
    all: 'All', allTasks: 'All tasks', myProjects: 'My projects', boardTitle: 'Move work forward', boardSubtitle: 'A visual view of what’s next, what’s moving, and what’s done.',
    calendarTitle: 'Your month, in focus', calendarSubtitle: 'Keep important milestones and deadlines in view.', today: 'Today', month: 'Month', week: 'Week',
    analyticsTitle: 'Progress, made visible', analyticsSubtitle: 'A closer look at your delivery pace and workload.', tasksDone: 'Tasks completed', createdTasks: 'Tasks created', workload: 'Workload by status', priorities: 'Priority breakdown',
    settingsTitle: 'Make NOVA yours', settingsSubtitle: 'Tune the workspace to match the way you like to work.', appearance: 'Appearance', darkMode: 'Dark appearance', lightMode: 'Light appearance', language: 'Language', data: 'Your data',
    exportJson: 'Export backup (JSON)', exportCsv: 'Export tasks (CSV)', importData: 'Import backup', resetData: 'Restore demo workspace', resetHint: 'This replaces your current local workspace with sample data.',
    taskTitle: 'Task title', taskTitlePlaceholder: 'What needs to get done?', description: 'Description', descriptionPlaceholder: 'Add a little context...', project: 'Project', selectProject: 'Choose a project',
    priorityLabel: 'Priority', dueDate: 'Due date', create: 'Create task', save: 'Save changes', cancel: 'Cancel', addTask: 'Add task', projectName: 'Project name', projectNamePlaceholder: 'e.g. Website refresh', projectDescription: 'What is this project about?', createProject: 'Create project',
    todo: 'To do', progress: 'In progress', review: 'In review', done: 'Done', low: 'Low', medium: 'Medium', high: 'High',
    noTasks: 'Nothing here yet', noTasksHint: 'Add a task to get things moving.', noProjects: 'Your next big thing starts here', noProjectsHint: 'Create a project and give your ideas a home.',
    tasks: 'tasks', overdue: 'Overdue', todayLabel: 'Due today', tomorrow: 'Tomorrow', thisMonth: 'This month',
    taskDetails: 'Task details', delete: 'Delete', edit: 'Edit', close: 'Close', savedLocally: 'Changes are saved on this device',
    demoData: 'Demo workspace', welcomeTag: 'YOUR SPACE TO MAKE PROGRESS', startHere: 'A little progress, every day.',
    quickActions: 'Quick actions', seeAll: 'See all', noDeadlines: 'No deadlines coming up', noDeadlinesHint: 'You have room to focus on the work that matters.',
    searchResults: 'Search results', noResults: 'No matching tasks or projects.', filter: 'Filter', clear: 'Clear', created: 'Created', updated: 'Updated',
    nameRequired: 'Please add a title first.', imported: 'Workspace imported successfully.', invalidFile: 'Could not read this backup file.', resetConfirm: 'Restore demo data? Your current local data will be replaced.',
    projectStatus: 'Project status', active: 'Active', paused: 'Paused', complete: 'Complete', editProject: 'Edit project', deleteProject: 'Delete project', deleteProjectConfirm: 'Delete this project? Its tasks will be kept as personal tasks.', projectUpdated: 'Project updated', projectDeleted: 'Project deleted', showMore: 'Show details', dragHint: 'Drag cards between columns',
    focusNav: 'Focus room', focusPageTitle: 'Make time for deep work', focusSubtitle: 'A calm space for focused sessions, short breaks, and meaningful progress.', focusMode: 'Focus session', breakMode: 'Break time', startTimer: 'Start session', pauseTimer: 'Pause timer', resetTimer: 'Reset timer', switchBreak: 'Take a break', switchFocus: 'Back to focus', sessionsCompleted: 'Sessions completed', sessionComplete: 'Focus session complete — take a well-earned break.', breakComplete: 'Break complete — ready for another focused session?', chooseTask: 'Focus task', noTask: 'No task selected', focusTip: 'Small, distraction-free sessions help turn plans into progress.', focusLength: 'Session length', minutes: 'min', shortBreak: 'Short break', longBreak: 'Long break', tags: 'Tags', tagsPlaceholder: 'Design, Research, Launch',
    monthNames: ['January','February','March','April','May','June','July','August','September','October','November','December'],
    dayNames: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
  },
  ar: {
    overview: 'نظرة عامة', projects: 'المشاريع', board: 'لوحة المهام', calendar: 'التقويم', analytics: 'التحليلات', settings: 'الإعدادات',
    workspace: 'مساحة العمل', insights: 'الرؤى والتحليلات', preferences: 'التفضيلات', search: 'ابحث عن أي شيء...',
    goodMorning: 'سعيدون بوجودك', subtitle: 'الخطة الواضحة تمنحك مساحة لإنجاز عمل رائع. إليك ملخص مساحة عملك.',
    newTask: 'مهمة جديدة', newProject: 'مشروع جديد', totalTasks: 'إجمالي المهام', inProgress: 'قيد التنفيذ', completed: 'مكتملة', activeProjects: 'مشاريع نشطة',
    completion: 'معدل الإنجاز', focusToday: 'تركيز اليوم', viewBoard: 'عرض اللوحة', upcoming: 'المواعيد القادمة', seeCalendar: 'عرض التقويم',
    projectsOverview: 'نظرة على المشاريع', viewProjects: 'كل المشاريع', activity: 'النشاط الأسبوعي', thisWeek: 'هذا الأسبوع', priority: 'الأولوية', due: 'تاريخ التسليم', status: 'الحالة',
    all: 'الكل', allTasks: 'كل المهام', myProjects: 'مشاريعي', boardTitle: 'حرّك عملك إلى الأمام', boardSubtitle: 'رؤية واضحة لما ينتظرك وما يجري تنفيذه وما اكتمل.',
    calendarTitle: 'شهر منظم وتركيز أوضح', calendarSubtitle: 'تابع المواعيد المهمة ومحطات إنجاز مشاريعك.', today: 'اليوم', month: 'الشهر', week: 'الأسبوع',
    analyticsTitle: 'إنجازك بالأرقام', analyticsSubtitle: 'نظرة أقرب إلى وتيرة إنجازك وتوزيع المهام.', tasksDone: 'مهام مكتملة', createdTasks: 'مهام مضافة', workload: 'توزيع المهام حسب الحالة', priorities: 'توزيع الأولويات',
    settingsTitle: 'خصص NOVA كما تحب', settingsSubtitle: 'اضبط مساحة العمل لتناسب طريقتك في الإنجاز.', appearance: 'المظهر', darkMode: 'المظهر الداكن', lightMode: 'المظهر الفاتح', language: 'اللغة', data: 'بياناتك',
    exportJson: 'تصدير نسخة احتياطية (JSON)', exportCsv: 'تصدير المهام (CSV)', importData: 'استيراد نسخة احتياطية', resetData: 'استعادة مساحة العمل التجريبية', resetHint: 'سيؤدي ذلك إلى استبدال بياناتك المحلية ببيانات تجريبية.',
    taskTitle: 'عنوان المهمة', taskTitlePlaceholder: 'ما الذي تريد إنجازه؟', description: 'الوصف', descriptionPlaceholder: 'أضف بعض التفاصيل...', project: 'المشروع', selectProject: 'اختر مشروعًا',
    priorityLabel: 'الأولوية', dueDate: 'تاريخ التسليم', create: 'إنشاء المهمة', save: 'حفظ التعديلات', cancel: 'إلغاء', addTask: 'إضافة مهمة', projectName: 'اسم المشروع', projectNamePlaceholder: 'مثال: تطوير الموقع', projectDescription: 'ما فكرة هذا المشروع؟', createProject: 'إنشاء المشروع',
    todo: 'قيد الانتظار', progress: 'قيد التنفيذ', review: 'قيد المراجعة', done: 'مكتملة', low: 'منخفضة', medium: 'متوسطة', high: 'عالية',
    noTasks: 'لا توجد مهام هنا بعد', noTasksHint: 'أضف مهمة جديدة لتبدأ الحركة.', noProjects: 'كل فكرة كبيرة تبدأ بخطوة', noProjectsHint: 'أنشئ مشروعًا واجعل لأفكارك مساحة خاصة.',
    tasks: 'مهام', overdue: 'متأخرة', todayLabel: 'تستحق اليوم', tomorrow: 'غدًا', thisMonth: 'هذا الشهر',
    taskDetails: 'تفاصيل المهمة', delete: 'حذف', edit: 'تعديل', close: 'إغلاق', savedLocally: 'يتم حفظ التغييرات على هذا الجهاز',
    demoData: 'مساحة تجريبية', welcomeTag: 'مساحتك لصناعة الإنجاز', startHere: 'إنجاز صغير كل يوم يصنع فرقًا.',
    quickActions: 'إجراءات سريعة', seeAll: 'عرض الكل', noDeadlines: 'لا توجد مواعيد قريبة', noDeadlinesHint: 'لديك مساحة للتركيز على العمل الأهم.',
    searchResults: 'نتائج البحث', noResults: 'لا توجد مهام أو مشاريع مطابقة.', filter: 'تصفية', clear: 'مسح', created: 'أُنشئت', updated: 'آخر تعديل',
    nameRequired: 'يرجى كتابة عنوان أولًا.', imported: 'تم استيراد مساحة العمل بنجاح.', invalidFile: 'تعذرت قراءة ملف النسخة الاحتياطية.', resetConfirm: 'استعادة البيانات التجريبية؟ سيتم استبدال بياناتك الحالية.',
    projectStatus: 'حالة المشروع', active: 'نشط', paused: 'متوقف مؤقتًا', complete: 'مكتمل', editProject: 'تعديل المشروع', deleteProject: 'حذف المشروع', deleteProjectConfirm: 'هل تريد حذف هذا المشروع؟ ستظل مهامه موجودة كمهام شخصية.', projectUpdated: 'تم تحديث المشروع', projectDeleted: 'تم حذف المشروع', showMore: 'عرض التفاصيل', dragHint: 'اسحب البطاقات بين الأعمدة',
    focusNav: 'وقت التركيز', focusPageTitle: 'خصص وقتًا للعمل العميق', focusSubtitle: 'مساحة هادئة لجلسات التركيز والاستراحات القصيرة والإنجاز الحقيقي.', focusMode: 'جلسة تركيز', breakMode: 'وقت الاستراحة', startTimer: 'ابدأ الجلسة', pauseTimer: 'إيقاف مؤقت', resetTimer: 'إعادة ضبط المؤقت', switchBreak: 'خذ استراحة', switchFocus: 'العودة للتركيز', sessionsCompleted: 'جلسات مكتملة', sessionComplete: 'اكتملت جلسة التركيز — تستحق استراحة قصيرة.', breakComplete: 'انتهت الاستراحة — هل أنت مستعد لجلسة تركيز جديدة؟', chooseTask: 'المهمة التي ستركز عليها', noTask: 'لم يتم اختيار مهمة', focusTip: 'جلسات قصيرة دون مشتتات تساعدك على تحويل الخطط إلى إنجاز.', focusLength: 'مدة الجلسة', minutes: 'دقيقة', shortBreak: 'استراحة قصيرة', longBreak: 'استراحة طويلة', tags: 'الوسوم', tagsPlaceholder: 'تصميم، بحث، إطلاق',
    monthNames: ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'],
    dayNames: ['الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت','الأحد'],
  }
};

const localDateKey = (value = new Date()) => {
  const date = value instanceof Date ? value : new Date(value);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};
const addDays = (n) => {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + n);
  return localDateKey(d);
};
const id = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
const demoWorkspace = () => ({
  projects: [
    { id: 'p1', name: 'Website redesign', description: 'A refreshed digital home with a thoughtful, clear experience.', color: 'violet', status: 'active', createdAt: addDays(-21) },
    { id: 'p2', name: 'Mobile app launch', description: 'Prepare the product experience for the first release.', color: 'cyan', status: 'active', createdAt: addDays(-14) },
    { id: 'p3', name: 'Brand foundation', description: 'Build a consistent visual language and brand toolkit.', color: 'amber', status: 'active', createdAt: addDays(-9) },
    { id: 'p4', name: 'Customer research', description: 'Turn user feedback into clear product opportunities.', color: 'rose', status: 'paused', createdAt: addDays(-5) },
  ],
  tasks: [
    { id: 't1', title: 'Map the new user journey', description: 'Outline the key entry points, moments of friction, and the happy path for new visitors.', projectId: 'p1', status: 'done', priority: 'high', dueDate: addDays(-2), createdAt: addDays(-12), tags: ['Research'] },
    { id: 't2', title: 'Explore visual directions', description: 'Create a few visual routes for the refreshed interface and compare typography options.', projectId: 'p1', status: 'progress', priority: 'high', dueDate: addDays(0), createdAt: addDays(-8), tags: ['Design'] },
    { id: 't3', title: 'Design the dashboard', description: 'Bring the new dashboard structure to life with reusable cards and clear hierarchy.', projectId: 'p1', status: 'review', priority: 'medium', dueDate: addDays(2), createdAt: addDays(-6), tags: ['UI'] },
    { id: 't4', title: 'Prepare component library', description: 'Define buttons, inputs, spacing, states, and reusable patterns.', projectId: 'p1', status: 'todo', priority: 'medium', dueDate: addDays(5), createdAt: addDays(-3), tags: ['System'] },
    { id: 't5', title: 'Build onboarding screens', description: 'Create the first-run flow and keep each step short and welcoming.', projectId: 'p2', status: 'progress', priority: 'high', dueDate: addDays(1), createdAt: addDays(-7), tags: ['Product'] },
    { id: 't6', title: 'Review accessibility states', description: 'Check focus states, contrast, labels, and touch target sizes.', projectId: 'p2', status: 'todo', priority: 'medium', dueDate: addDays(7), createdAt: addDays(-2), tags: ['Quality'] },
    { id: 't7', title: 'Finalize color palette', description: 'Choose core colors and document accessible combinations.', projectId: 'p3', status: 'done', priority: 'medium', dueDate: addDays(-1), createdAt: addDays(-8), tags: ['Brand'] },
    { id: 't8', title: 'Create brand guidelines', description: 'Document logo usage, typography, imagery, and voice.', projectId: 'p3', status: 'todo', priority: 'low', dueDate: addDays(9), createdAt: addDays(-1), tags: ['Brand'] },
    { id: 't9', title: 'Synthesize interview notes', description: 'Group observations into themes and identify the strongest opportunities.', projectId: 'p4', status: 'review', priority: 'low', dueDate: addDays(4), createdAt: addDays(-4), tags: ['Research'] },
    { id: 't10', title: 'Draft release checklist', description: 'Collect the final product, content, and QA checks before launch.', projectId: 'p2', status: 'todo', priority: 'high', dueDate: addDays(3), createdAt: addDays(-1), tags: ['Launch'] },
  ],
  theme: 'dark', language: 'en'
});

function normalizeWorkspace(input) {
  const fallback = demoWorkspace();
  const source = input && typeof input === 'object' ? input : {};
  const rawProjects = Array.isArray(source.projects) ? source.projects : fallback.projects;
  const projects = rawProjects.filter(project => project && typeof project === 'object').map(project => ({
    id: String(project.id || id()),
    name: String(project.name || 'Untitled project').trim().slice(0, 90) || 'Untitled project',
    description: String(project.description || '').slice(0, 600),
    color: COLORS.includes(project.color) ? project.color : 'violet',
    status: ['active', 'paused', 'complete'].includes(project.status) ? project.status : 'active',
    createdAt: /^\d{4}-\d{2}-\d{2}$/.test(String(project.createdAt || '')) ? project.createdAt : localDateKey(),
  }));
  const projectIds = new Set(projects.map(project => project.id));
  const rawTasks = Array.isArray(source.tasks) ? source.tasks : fallback.tasks;
  const tasks = rawTasks.filter(task => task && typeof task === 'object').map(task => ({
    id: String(task.id || id()),
    title: String(task.title || 'Untitled task').trim().slice(0, 140) || 'Untitled task',
    description: String(task.description || '').slice(0, 2000),
    projectId: projectIds.has(String(task.projectId || '')) ? String(task.projectId) : '',
    status: STATUSES.includes(task.status) ? task.status : 'todo',
    priority: PRIORITIES.includes(task.priority) ? task.priority : 'medium',
    dueDate: /^\d{4}-\d{2}-\d{2}$/.test(String(task.dueDate || '')) ? task.dueDate : '',
    createdAt: /^\d{4}-\d{2}-\d{2}$/.test(String(task.createdAt || '')) ? task.createdAt : localDateKey(),
    tags: Array.isArray(task.tags) ? task.tags.filter(tag => typeof tag === 'string').slice(0, 12).map(tag => tag.slice(0, 32)) : [],
  }));
  return { projects, tasks, theme: source.theme === 'light' ? 'light' : 'dark', language: source.language === 'ar' ? 'ar' : 'en' };
}
function loadWorkspace() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return demoWorkspace();
    return normalizeWorkspace(JSON.parse(raw));
  } catch { return demoWorkspace(); }
}
function downloadFile(name, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
const dayKey = (value) => value || '';
const dateLabel = (value, locale) => value ? new Intl.DateTimeFormat(locale === 'ar' ? 'ar-EG' : 'en-US', { month: 'short', day: 'numeric' }).format(new Date(`${value}T12:00:00`)) : '—';
const sameDay = (a, b) => a === b;
const initials = (name) => name.split(' ').map(x => x[0]).slice(0, 2).join('').toUpperCase();

function App() {
  const [workspace, setWorkspace] = useState(loadWorkspace);
  const [page, setPage] = useState('overview');
  const [query, setQuery] = useState('');
  const [modal, setModal] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);
  const [mobileNav, setMobileNav] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [calendarDate, setCalendarDate] = useState(new Date());
  const [toast, setToast] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);
  const importRef = useRef(null);
  const searchRef = useRef(null);
  const lang = workspace.language || 'en';
  const t = (key) => translations[lang][key] ?? translations.en[key] ?? key;
  const isAr = lang === 'ar';

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(workspace)); }
    catch { setToast(lang === 'ar' ? 'تعذر حفظ البيانات محليًا. صدّر نسخة احتياطية.' : 'Local storage is unavailable. Please export a backup.'); }
  }, [workspace]);
  useEffect(() => {
    const handleKeys = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchRef.current?.focus();
      }
      if (event.key === 'Escape') { setModal(null); setMobileNav(false); }
    };
    window.addEventListener('keydown', handleKeys);
    return () => window.removeEventListener('keydown', handleKeys);
  }, []);
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(''), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  const tasks = workspace.tasks;
  const projects = workspace.projects;
  const stats = useMemo(() => ({
    total: tasks.length,
    progress: tasks.filter(x => x.status === 'progress').length,
    done: tasks.filter(x => x.status === 'done').length,
    activeProjects: projects.filter(x => x.status === 'active').length,
    rate: tasks.length ? Math.round(tasks.filter(x => x.status === 'done').length / tasks.length * 100) : 0,
  }), [tasks, projects]);
  const visibleTasks = useMemo(() => tasks.filter(task => {
    const p = projects.find(x => x.id === task.projectId);
    const matchesQuery = !query || `${task.title} ${task.description} ${p?.name || ''} ${(task.tags || []).join(' ')}`.toLowerCase().includes(query.toLowerCase());
    const matchesStatus = filterStatus === 'all' || task.status === filterStatus;
    const matchesPriority = filterPriority === 'all' || task.priority === filterPriority;
    return matchesQuery && matchesStatus && matchesPriority;
  }), [tasks, projects, query, filterStatus, filterPriority]);
  const projectProgress = (projectId) => {
    const related = tasks.filter(x => x.projectId === projectId);
    return related.length ? Math.round(related.filter(x => x.status === 'done').length / related.length * 100) : 0;
  };
  const projectTaskCount = (projectId) => tasks.filter(x => x.projectId === projectId).length;
  const projectById = (projectId) => projects.find(x => x.id === projectId);
  const dueSoon = [...tasks].filter(x => x.status !== 'done' && x.dueDate >= addDays(0)).sort((a,b) => a.dueDate.localeCompare(b.dueDate)).slice(0, 4);
  const todaysTasks = tasks.filter(x => x.dueDate === addDays(0) && x.status !== 'done');

  const updateTask = (taskId, patch) => setWorkspace(prev => ({ ...prev, tasks: prev.tasks.map(x => x.id === taskId ? { ...x, ...patch } : x) }));
  const createTask = (data) => {
    const task = { id: id(), ...data, createdAt: localDateKey(), tags: data.tags || [] };
    setWorkspace(prev => ({ ...prev, tasks: [task, ...prev.tasks] })); setModal(null); setToast(isAr ? 'تمت إضافة المهمة' : 'Task added');
  };
  const createProject = (data) => {
    const project = { id: id(), ...data, status: 'active', createdAt: localDateKey() };
    setWorkspace(prev => ({ ...prev, projects: [...prev.projects, project] })); setModal(null); setToast(isAr ? 'تم إنشاء المشروع' : 'Project created');
  };
  const openProjectEditor = (project) => { setSelectedProject(project); setModal('editProject'); };
  const updateProject = (projectId, patch) => {
    setWorkspace(prev => ({ ...prev, projects: prev.projects.map(project => project.id === projectId ? { ...project, ...patch } : project) }));
    setModal(null); setSelectedProject(null); setToast(t('projectUpdated'));
  };
  const deleteProject = (projectId) => {
    if (!window.confirm(t('deleteProjectConfirm'))) return;
    setWorkspace(prev => ({
      ...prev,
      projects: prev.projects.filter(project => project.id !== projectId),
      tasks: prev.tasks.map(task => task.projectId === projectId ? { ...task, projectId: '' } : task),
    }));
    setModal(null); setSelectedProject(null); setToast(t('projectDeleted'));
  };
  const deleteTask = (taskId) => {
    setWorkspace(prev => ({ ...prev, tasks: prev.tasks.filter(x => x.id !== taskId) })); setModal(null); setToast(isAr ? 'تم حذف المهمة' : 'Task deleted');
  };
  const changeStatus = (taskId, status) => updateTask(taskId, { status });
  const setTheme = (theme) => setWorkspace(prev => ({ ...prev, theme }));
  const setLanguage = (language) => setWorkspace(prev => ({ ...prev, language }));
  const exportJson = () => downloadFile('nova-tasks-backup.json', JSON.stringify({ format: 'nova-tasks-backup', version: 1, exportedAt: new Date().toISOString(), workspace }, null, 2), 'application/json;charset=utf-8');
  const exportCsv = () => {
    const header = ['Title','Description','Project','Status','Priority','Due date'];
    const rows = tasks.map(x => [x.title, x.description, projectById(x.projectId)?.name || '', x.status, x.priority, x.dueDate]);
    const safeCell = (value) => {
      let text = String(value ?? '');
      if (/^[\s]*[=+@-]/.test(text)) text = `'${text}`;
      return `"${text.replaceAll('"', '""')}"`;
    };
    const csv = [header, ...rows].map(row => row.map(safeCell).join(',')).join('\n');
    downloadFile('nova-tasks.csv', '\ufeff' + csv, 'text/csv;charset=utf-8;');
  };
  const importJson = (event) => {
    const file = event.target.files?.[0]; if (!file) return;
    if (file.size > 5 * 1024 * 1024) { setToast(t('invalidFile')); event.target.value = ''; return; }
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (parsed?.format === 'nova-tasks-backup' && ![1].includes(parsed.version)) throw new Error('Unsupported backup version');
        const payload = parsed?.format === 'nova-tasks-backup' ? parsed.workspace : parsed;
        if (!payload || !Array.isArray(payload.projects) || !Array.isArray(payload.tasks) || payload.projects.length > 500 || payload.tasks.length > 10000) throw new Error('Invalid backup');
        setWorkspace(normalizeWorkspace(payload));
        setToast(t('imported'));
      } catch {
        setToast(t('invalidFile'));
      } finally {
        event.target.value = '';
      }
    };
    reader.onerror = () => { setToast(t('invalidFile')); event.target.value = ''; };
    reader.readAsText(file);
  };
  const resetDemo = () => { if (window.confirm(t('resetConfirm'))) { setWorkspace(demoWorkspace()); setPage('overview'); setToast(isAr ? 'تمت استعادة البيانات التجريبية' : 'Demo workspace restored'); } };
  const openTask = (task) => { setSelectedTask(task); setModal('taskDetails'); };

  const navGroups = [
    { title: t('workspace'), items: [
      { id: 'overview', label: t('overview'), icon: LayoutDashboard },
      { id: 'projects', label: t('projects'), icon: FolderKanban },
      { id: 'board', label: t('board'), icon: PanelsTopLeft },
      { id: 'calendar', label: t('calendar'), icon: CalendarDays },
      { id: 'focus', label: t('focusNav'), icon: Timer },
    ]},
    { title: t('insights'), items: [ { id: 'analytics', label: t('analytics'), icon: BarChart3 } ] },
    { title: t('preferences'), items: [ { id: 'settings', label: t('settings'), icon: Settings2 } ] },
  ];

  const pageTitle = { overview: t('overview'), projects: t('projects'), board: t('board'), calendar: t('calendar'), focus: t('focusNav'), analytics: t('analytics'), settings: t('settings') }[page];

  return (
    <div className={`app-shell ${workspace.theme === 'light' ? 'theme-light' : 'theme-dark'}`} dir={isAr ? 'rtl' : 'ltr'} lang={lang}>
      <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
      <aside className={`sidebar ${mobileNav ? 'sidebar-open' : ''}`}>
        <div className="brand-row">
          <div className="brand-mark"><span>N</span><i/></div>
          <div className="brand-copy"><strong>NOVA<span>.</span></strong><small>TASKS WORKSPACE</small></div>
          <button className="icon-btn sidebar-close" onClick={() => setMobileNav(false)} aria-label="Close menu"><X size={18}/></button>
        </div>
        <div className="workspace-switcher">
          <div className="workspace-avatar"><Sparkles size={17}/></div>
          <div className="workspace-meta"><b>{isAr ? 'مساحة العمل الرئيسية' : 'Main workspace'}</b><span>{t('demoData')}</span></div>
          <ChevronDown size={15} className="muted-icon"/>
        </div>
        <nav className="side-nav">
          {navGroups.map(group => <div className="nav-group" key={group.title}>
            <div className="nav-label">{group.title}</div>
            {group.items.map(item => {
              const Icon = item.icon;
              return <button key={item.id} className={`nav-link ${page === item.id ? 'active' : ''}`} onClick={() => { setPage(item.id); setMobileNav(false); }}>
                <Icon size={18} strokeWidth={1.8}/><span>{item.label}</span>{item.id === 'board' && <em>{tasks.filter(x => x.status !== 'done').length}</em>}
              </button>;
            })}
          </div>)}
        </nav>
        <div className="sidebar-spacer"/>
        <div className="sidebar-progress">
          <div className="mini-orbit"><Target size={19}/></div>
          <div className="sidebar-progress-copy"><b>{isAr ? 'استمر في التقدم' : 'Keep the momentum'}</b><span>{isAr ? 'كل خطوة صغيرة تصنع فرقًا.' : 'Small steps add up to big things.'}</span></div>
          <div className="sidebar-progress-track"><i style={{width: `${stats.rate}%`}}/></div>
          <div className="sidebar-progress-foot"><span>{t('completion')}</span><b>{stats.rate}%</b></div>
        </div>
        <div className="profile-row">
          <div className="profile-avatar">M</div>
          <div className="profile-copy"><b>Merfat</b><span>{isAr ? 'مساحة شخصية' : 'Personal workspace'}</span></div>
          <button className="icon-btn profile-more" onClick={() => setPage('settings')} aria-label="Profile settings"><MoreHorizontal size={18}/></button>
        </div>
      </aside>
      {mobileNav && <button className="mobile-scrim" onClick={() => setMobileNav(false)} aria-label="Close navigation"/>}

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-btn mobile-menu" onClick={() => setMobileNav(true)} aria-label="Open menu"><Menu size={20}/></button>
            <div className="breadcrumb"><span>NOVA</span><ChevronRight size={14}/><b>{pageTitle}</b></div>
          </div>
          <div className="topbar-actions">
            <label className="search-box"><Search size={17}/><input ref={searchRef} value={query} onChange={e => { setQuery(e.target.value); if (e.target.value) setPage('board'); }} placeholder={t('search')} aria-label={t('search')}/><kbd><Command size={11}/> K</kbd></label>
            <button className="icon-btn theme-toggle" onClick={() => setTheme(workspace.theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme">{workspace.theme === 'dark' ? <Sun size={18}/> : <Moon size={18}/>}</button>
            <button className="icon-btn notification-btn" onClick={() => setToast(isAr ? 'لا توجد إشعارات جديدة' : 'You are all caught up')} aria-label="Notifications"><Bell size={18}/><i/></button>
            <button className="language-toggle" onClick={() => setLanguage(lang === 'en' ? 'ar' : 'en')}><Languages size={16}/><span>{lang === 'en' ? 'عربي' : 'English'}</span></button>
          </div>
        </header>

        <div className="page-content">
          {page === 'overview' && <Overview t={t} isAr={isAr} stats={stats} tasks={tasks} projects={projects} projectProgress={projectProgress} projectTaskCount={projectTaskCount} projectById={projectById} dueSoon={dueSoon} todaysTasks={todaysTasks} onNavigate={setPage} onNewTask={() => setModal('newTask')} onNewProject={() => setModal('newProject')} onOpenTask={openTask}/>}
          {page === 'projects' && <ProjectsPage t={t} projects={projects} projectProgress={projectProgress} projectTaskCount={projectTaskCount} onNewProject={() => setModal('newProject')} onEditProject={openProjectEditor} onOpenTask={openTask} tasks={tasks}/>}
          {page === 'board' && <BoardPage t={t} tasks={visibleTasks} projects={projects} projectById={projectById} onNewTask={() => setModal('newTask')} onOpenTask={openTask} onChangeStatus={changeStatus} filterStatus={filterStatus} setFilterStatus={setFilterStatus} filterPriority={filterPriority} setFilterPriority={setFilterPriority} query={query}/>}
          {page === 'calendar' && <CalendarPage t={t} tasks={tasks} calendarDate={calendarDate} setCalendarDate={setCalendarDate} onOpenTask={openTask}/> }
          {page === 'focus' && <FocusPage t={t} tasks={tasks} projects={projects} onOpenTask={openTask}/>} 
          {page === 'analytics' && <AnalyticsPage t={t} stats={stats} tasks={tasks}/>}
          {page === 'settings' && <SettingsPage t={t} theme={workspace.theme} language={lang} setTheme={setTheme} setLanguage={setLanguage} exportJson={exportJson} exportCsv={exportCsv} importRef={importRef} importJson={importJson} resetDemo={resetDemo}/>}
        </div>
        <footer className="footer-note"><span><span className="online-dot"/> {t('savedLocally')}</span><span>© {new Date().getFullYear()} NOVA TASKS <i>•</i> {isAr ? 'صُنع للإنجاز' : 'Made for meaningful progress'}</span></footer>
      </main>

      {modal === 'newTask' && <TaskModal t={t} projects={projects} onClose={() => setModal(null)} onSubmit={createTask}/>}
      {modal === 'newProject' && <ProjectModal t={t} onClose={() => setModal(null)} onSubmit={createProject}/>}
      {modal === 'editProject' && selectedProject && <ProjectModal t={t} initialProject={selectedProject} onClose={() => { setModal(null); setSelectedProject(null); }} onSubmit={(data) => updateProject(selectedProject.id, data)} onDelete={() => deleteProject(selectedProject.id)}/>} 
      {modal === 'taskDetails' && selectedTask && <TaskDetailsModal t={t} task={tasks.find(x => x.id === selectedTask.id) || selectedTask} projects={projects} onClose={() => setModal(null)} onUpdate={updateTask} onDelete={deleteTask}/>}
      {toast && <div className="toast"><span className="toast-check"><Check size={14}/></span>{toast}</div>}
    </div>
  );
}

function PageHeading({ eyebrow, title, subtitle, actions }) {
  return <div className="page-heading"><div><div className="eyebrow"><span/>{eyebrow}</div><h1>{title}</h1><p>{subtitle}</p></div>{actions && <div className="heading-actions">{actions}</div>}</div>;
}
function PrimaryButton({ children, onClick, icon: Icon = Plus, variant = 'primary' }) { return <button className={`btn btn-${variant}`} onClick={onClick}>{Icon && <Icon size={16}/>}<span>{children}</span></button>; }
function StatCard({ icon: Icon, label, value, note, trend, tone }) {
  return <div className={`stat-card tone-${tone}`}><div className="stat-top"><span className="stat-icon"><Icon size={18}/></span><span className="stat-trend">{trend === 'LIVE' ? <Activity size={12}/> : <ArrowUpRight size={13}/>} {trend}</span></div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-note">{note}</div><div className="stat-decoration"/></div>;
}
function TaskRow({ task, project, t, onClick, compact = false }) {
  return <button className={`task-row ${compact ? 'task-row-compact' : ''}`} onClick={onClick}>
    <span className={`task-check ${task.status === 'done' ? 'checked' : ''}`}>{task.status === 'done' && <Check size={11}/>}</span>
    <span className="task-row-main"><b>{task.title}</b><small><span className={`project-dot ${project?.color || 'violet'}`}/>{project?.name || 'Personal'} <i>·</i> {dateLabel(task.dueDate, t('monthNames')[0] === 'يناير' ? 'ar' : 'en')}</small></span>
    <span className={`priority-dot priority-${task.priority}`} title={t(task.priority)}/>
  </button>;
}
function ProjectProgress({ project, progress, count, t }) {
  return <div className="project-progress-row"><div className={`project-icon ${project.color}`}><FolderKanban size={17}/></div><div className="project-progress-main"><div className="project-progress-heading"><b>{project.name}</b><span>{progress}%</span></div><div className="progress-track"><i className={project.color} style={{width: `${progress}%`}}/></div><small>{count} {t('tasks')}</small></div></div>;
}
function Overview({ t, isAr, stats, tasks, projects, projectProgress, projectTaskCount, projectById, dueSoon, todaysTasks, onNavigate, onNewTask, onNewProject, onOpenTask }) {
  const focus = (todaysTasks.length ? todaysTasks : tasks.filter(x => x.status !== 'done').sort((a,b) => (a.dueDate || '').localeCompare(b.dueDate || ''))).slice(0, 4);
  const week = Array.from({ length: 7 }, (_, i) => tasks.filter(x => x.createdAt === addDays(i - 6)).length);
  const weekMax = Math.max(...week, 1);
  return <>
    <section className="hero-panel">
      <div className="hero-grid"/>
      <div className="hero-glow"/>
      <div className="hero-content"><div className="hero-kicker"><Sparkles size={13}/> {t('welcomeTag')}</div><h1>{t('goodMorning')}, <span>Merfat</span><b>✦</b></h1><p>{t('subtitle')}</p><div className="hero-buttons"><PrimaryButton onClick={onNewTask}>{t('newTask')}</PrimaryButton><button className="btn btn-glass" onClick={() => onNavigate('projects')}><FolderKanban size={16}/>{t('myProjects')}</button></div></div>
      <div className="hero-art" aria-hidden="true"><div className="hero-ring ring-a"/><div className="hero-ring ring-b"/><div className="hero-core"><Zap size={34}/></div><div className="orbit-dot dot-a"/><div className="orbit-dot dot-b"/><div className="orbit-dot dot-c"/><div className="hero-art-caption"><span>YOUR NEXT</span><b>BIG THING</b><small>STARTS HERE</small></div></div>
      <div className="hero-bottom"><span><span className="hero-live-dot"/>{t('demoData')}</span><span>{new Intl.DateTimeFormat(isAr ? 'ar-EG' : 'en-US', { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date())}</span></div>
    </section>
    <div className="stats-grid">
      <StatCard icon={ListTodo} label={t('totalTasks')} value={stats.total.toString().padStart(2,'0')} note={isAr ? 'كل ما يحتاج إلى إنجاز' : 'Across all your projects'} trend="LIVE" tone="violet"/>
      <StatCard icon={Activity} label={t('inProgress')} value={stats.progress.toString().padStart(2,'0')} note={isAr ? 'مهام تتحرك للأمام' : 'Work currently moving'} trend="LIVE" tone="cyan"/>
      <StatCard icon={CheckCheck} label={t('completed')} value={stats.done.toString().padStart(2,'0')} note={isAr ? 'خطوات أُنجزت بنجاح' : 'Milestones reached'} trend="LIVE" tone="green"/>
      <StatCard icon={BriefcaseBusiness} label={t('activeProjects')} value={stats.activeProjects.toString().padStart(2,'0')} note={isAr ? 'مساحات عمل نشطة' : 'Projects in motion'} trend="LIVE" tone="amber"/>
    </div>

    <div className="content-grid content-grid-main">
      <section className="panel focus-panel"><div className="panel-heading"><div><div className="section-kicker">{t('quickActions')}</div><h2>{t('focusToday')}</h2></div><button className="text-link" onClick={() => onNavigate('board')}>{t('viewBoard')} <ChevronRight size={14}/></button></div>
        {focus.length ? <div className="task-list">{focus.map(task => <TaskRow key={task.id} task={task} project={projectById(task.projectId)} t={t} onClick={() => onOpenTask(task)}/>)}</div> : <EmptyState t={t} icon={CheckCheck}/>}
        <div className="focus-footer"><span><span className="tiny-pulse"/>{todaysTasks.length ? `${todaysTasks.length} ${isAr ? 'مهام تستحق اليوم' : 'tasks due today'}` : t('startHere')}</span><button className="round-action" onClick={onNewTask}><Plus size={16}/></button></div>
      </section>
      <section className="panel completion-panel"><div className="panel-heading"><div><div className="section-kicker">{t('insights')}</div><h2>{t('completion')}</h2></div><span className="badge-soft"><Activity size={13}/>{isAr ? 'نظرة عامة' : 'All time'}</span></div>
        <div className="completion-visual"><div className="donut" style={{'--progress': `${stats.rate * 3.6}deg`}}><div className="donut-inner"><strong>{stats.rate}%</strong><small>{t('completed')}</small></div></div><div className="completion-copy"><b>{stats.done} <small>/ {stats.total}</small></b><span>{isAr ? 'من المهام تم إنجازها' : 'tasks completed so far'}</span><div className="trend-positive"><ArrowUpRight size={14}/>{isAr ? 'استمر على هذا الإيقاع' : 'Keep your momentum going'}</div></div></div>
        <div className="completion-legend"><span><i className="legend-violet"/>{t('done')}</span><span><i className="legend-muted"/>{t('todo')}</span><span><i className="legend-cyan"/>{t('progress')}</span></div>
      </section>
    </div>

    <div className="content-grid content-grid-lower">
      <section className="panel"><div className="panel-heading"><div><div className="section-kicker">{t('workspace')}</div><h2>{t('projectsOverview')}</h2></div><button className="text-link" onClick={() => onNavigate('projects')}>{t('viewProjects')} <ChevronRight size={14}/></button></div>
        <div className="project-progress-list">{projects.slice(0,4).map(p => <ProjectProgress key={p.id} project={p} progress={projectProgress(p.id)} count={projectTaskCount(p.id)} t={t}/>)}</div>
        <button className="add-project-inline" onClick={onNewProject}><Plus size={15}/>{t('newProject')}</button>
      </section>
      <section className="panel activity-panel"><div className="panel-heading"><div><div className="section-kicker">{t('insights')}</div><h2>{t('activity')}</h2></div><span className="badge-soft">{t('thisWeek')}</span></div>
        <div className="activity-chart"><div className="chart-y-labels"><span>100%</span><span>75%</span><span>50%</span><span>25%</span><span>0%</span></div><div className="chart-plot"><div className="chart-gridlines"><i/><i/><i/><i/><i/></div><div className="bar-set">{week.map((v,i)=><div className="bar-wrap" key={i}><div className={`activity-bar ${i === 5 ? 'bar-highlight' : ''}`} style={{height: `${v ? Math.max(9, v/weekMax*100) : 3}%`}}><span>{v}</span></div><small>{new Intl.DateTimeFormat(isAr ? 'ar-EG' : 'en-US', { weekday: 'short' }).format(new Date(`${addDays(i - 6)}T12:00:00`))}</small></div>)}</div></div></div>
        <div className="chart-foot"><span><i className="chart-legend-dot"/>{isAr ? 'مهام أُضيفت يوميًا' : 'Tasks added each day'}</span><b>{isAr ? 'بيانات من قائمة مهامك' : 'Based on your task list'} <Activity size={13}/></b></div>
      </section>
    </div>

    <div className="content-grid single-lower"><section className="panel upcoming-panel"><div className="panel-heading"><div><div className="section-kicker">{t('calendar')}</div><h2>{t('upcoming')}</h2></div><button className="text-link" onClick={() => onNavigate('calendar')}>{t('seeCalendar')} <ChevronRight size={14}/></button></div>
      {dueSoon.length ? <div className="upcoming-list">{dueSoon.map((task,i)=><button key={task.id} className="upcoming-item" onClick={() => onOpenTask(task)}><div className="upcoming-date"><b>{new Date(`${task.dueDate}T12:00:00`).getDate()}</b><small>{new Intl.DateTimeFormat(isAr ? 'ar-EG' : 'en-US', {month:'short'}).format(new Date(`${task.dueDate}T12:00:00`))}</small></div><div className="upcoming-copy"><b>{task.title}</b><span>{projectById(task.projectId)?.name || 'Personal'}</span></div><span className={`priority-pill priority-${task.priority}`}>{t(task.priority)}</span><ChevronRight size={15}/></button>)}</div> : <EmptyState t={t} icon={CalendarCheck2}/>}
    </section></div>
  </>;
}
function EmptyState({ t, icon: Icon = ListTodo }) { return <div className="empty-state"><span><Icon size={23}/></span><b>{t('noTasks')}</b><small>{t('noTasksHint')}</small></div>; }

function ProjectsPage({ t, projects, projectProgress, projectTaskCount, onNewProject, onEditProject, onOpenTask, tasks }) {
  return <><PageHeading eyebrow="YOUR WORKSPACE" title={t('projects')} subtitle={t('boardSubtitle')} actions={<PrimaryButton onClick={onNewProject}>{t('newProject')}</PrimaryButton>}/>
    {projects.length ? <div className="projects-grid">{projects.map(project => {
      const related = tasks.filter(x => x.projectId === project.id); const pct = projectProgress(project.id);
      return <article className={`project-card project-${project.color}`} key={project.id}><div className="project-card-top"><div className={`project-large-icon ${project.color}`}><FolderKanban size={21}/></div><button className="icon-btn" onClick={() => onEditProject(project)} aria-label={t('editProject')} title={t('editProject')}><MoreHorizontal size={18}/></button></div><div className="project-card-name">{project.name}</div><p>{project.description || 'A focused space for meaningful work.'}</p><div className="project-card-meta"><span><ListTodo size={14}/>{projectTaskCount(project.id)} {t('tasks')}</span><span className={`project-state ${project.status}`}>{t(project.status)}</span></div><div className="project-card-progress"><div><span>{t('completion')}</span><b>{pct}%</b></div><div className="progress-track"><i className={project.color} style={{width: `${pct}%`}}/></div></div><div className="project-card-tasks">{related.slice(0,3).map(task=><button key={task.id} onClick={() => onOpenTask(task)}><span className={`status-mini ${task.status}`}/>{task.title}</button>)}</div></article>;
    })}<button className="project-create-card" onClick={onNewProject}><span><Plus size={23}/></span><b>{t('newProject')}</b><small>{t('noProjectsHint')}</small></button></div> : <div className="panel empty-projects"><EmptyState t={t} icon={FolderKanban}/><PrimaryButton onClick={onNewProject}>{t('newProject')}</PrimaryButton></div>}
  </>;
}

function BoardPage({ t, tasks, projects, projectById, onNewTask, onOpenTask, onChangeStatus, filterStatus, setFilterStatus, filterPriority, setFilterPriority, query }) {
  const [dragging, setDragging] = useState(null);
  return <><PageHeading eyebrow="TASK MANAGEMENT" title={t('boardTitle')} subtitle={t('boardSubtitle')} actions={<PrimaryButton onClick={onNewTask}>{t('newTask')}</PrimaryButton>}/>
    <div className="board-toolbar"><div className="board-toolbar-left"><span className="board-count"><b>{tasks.length}</b> {t('allTasks')}</span><span className="toolbar-separator"/><span className="drag-hint"><GripVertical size={14}/>{t('dragHint')}</span></div><div className="filters"><label><Filter size={14}/><select value={filterStatus} onChange={e=>setFilterStatus(e.target.value)}><option value="all">{t('all')} · {t('status')}</option>{STATUSES.map(s=><option key={s} value={s}>{t(s)}</option>)}</select></label><label><SlidersHorizontal size={14}/><select value={filterPriority} onChange={e=>setFilterPriority(e.target.value)}><option value="all">{t('all')} · {t('priority')}</option>{PRIORITIES.map(s=><option key={s} value={s}>{t(s)}</option>)}</select></label></div></div>
    {query && <div className="search-result-note"><Search size={14}/>{t('searchResults')}: <b>{query}</b></div>}
    <div className="kanban-grid">{STATUSES.map(status => {
      const items = tasks.filter(x=>x.status===status);
      return <section key={status} className={`kanban-column column-${status}`} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault(); const droppedId=e.dataTransfer.getData('text/plain')||dragging; if(droppedId) onChangeStatus(droppedId,status); setDragging(null);}}>
        <div className="kanban-heading"><div className={`column-status status-${status}`}/><b>{t(status)}</b><span>{items.length}</span><button className="column-add" onClick={onNewTask}><Plus size={15}/></button></div>
        <div className="kanban-cards">{items.map(task=><article key={task.id} className={`kanban-card ${dragging===task.id?'is-dragging':''}`} draggable onDragStart={(e)=>{setDragging(task.id);e.dataTransfer.setData('text/plain',task.id);e.dataTransfer.effectAllowed='move';}} onDragEnd={()=>setDragging(null)} onClick={()=>onOpenTask(task)}><div className="kanban-card-top"><span className={`priority-pill priority-${task.priority}`}>{t(task.priority)}</span><button className="card-grip" onClick={e=>e.stopPropagation()}><GripVertical size={15}/></button></div><h3>{task.title}</h3><p>{task.description}</p>{task.tags?.length>0&&<div className="task-tag-list">{task.tags.slice(0,3).map(tag=><span key={tag}>{tag}</span>)}</div>}<div className="kanban-card-bottom"><span className="kanban-project"><i className={`project-dot ${projectById(task.projectId)?.color||'violet'}`}/>{projectById(task.projectId)?.name||'Personal'}</span><span className="task-due"><CalendarDays size={12}/>{dateLabel(task.dueDate, t('monthNames')[0] === 'يناير' ? 'ar' : 'en')}</span></div></article>)}
          {items.length===0 && <div className="column-empty"><CircleDot size={17}/><span>{t('noTasks')}</span></div>}
        </div>
      </section>;
    })}</div>
  </>;
}

function CalendarPage({ t, tasks, calendarDate, setCalendarDate, onOpenTask }) {
  const year = calendarDate.getFullYear(), month = calendarDate.getMonth();
  const first = new Date(year, month, 1); const offset = (first.getDay()+6)%7; const days = new Date(year, month+1, 0).getDate();
  const cells = [...Array(offset).fill(null), ...Array.from({length:days},(_,i)=>i+1)]; while(cells.length%7) cells.push(null);
  const todayKey = localDateKey();
  const monthName = t('monthNames')[month];
  const dateFor = (day) => `${year}-${String(month+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
  const prev = () => setCalendarDate(new Date(year, month-1, 1)); const next = () => setCalendarDate(new Date(year, month+1, 1));
  return <><PageHeading eyebrow="PLAN WITH CLARITY" title={t('calendarTitle')} subtitle={t('calendarSubtitle')} actions={<PrimaryButton onClick={()=>setCalendarDate(new Date())} icon={CalendarDays}>{t('today')}</PrimaryButton>}/>
    <section className="panel calendar-panel"><div className="calendar-toolbar"><div className="calendar-month-title"><h2>{monthName} <span>{year}</span></h2><div className="calendar-arrows"><button className="icon-btn" onClick={prev}><ChevronLeft size={18}/></button><button className="icon-btn" onClick={next}><ChevronRight size={18}/></button></div></div><div className="calendar-key"><span><i className="key-violet"/>{t('tasks')}</span><span><i className="key-cyan"/>{t('done')}</span></div></div>
      <div className="calendar-grid">{t('dayNames').map(day=><div className="calendar-day-label" key={day}>{day}</div>)}{cells.map((day,index)=>{
        const date = day ? dateFor(day) : ''; const dayTasks = tasks.filter(x=>x.dueDate===date);
        return <div key={`${date}-${index}`} className={`calendar-cell ${!day?'is-blank':''} ${date===todayKey?'is-today':''}`}><div className="calendar-cell-head">{day && <span>{day}</span>}{day && date===todayKey && <i/>}</div><div className="calendar-events">{dayTasks.slice(0,3).map(task=><button key={task.id} className={`calendar-event ${task.status==='done'?'event-done':''}`} onClick={()=>onOpenTask(task)} title={task.title}>{task.title}</button>)}{dayTasks.length>3&&<small>+{dayTasks.length-3} more</small>}</div></div>;
      })}</div>
    </section>
    <div className="calendar-bottom"><div className="panel calendar-note"><div className="calendar-note-icon"><CalendarCheck2 size={19}/></div><div><b>{t('upcoming')}</b><span>{tasks.filter(x=>x.status!=='done' && x.dueDate>=todayKey).length} {t('tasks')} {t('thisMonth').toLowerCase()}</span></div></div><div className="panel calendar-note"><div className="calendar-note-icon cyan"><Target size={19}/></div><div><b>{t('completion')}</b><span>{tasks.length?Math.round(tasks.filter(x=>x.status==='done').length/tasks.length*100):0}% {t('completed').toLowerCase()}</span></div></div></div>
  </>;
}

function FocusPage({ t, tasks, projects, onOpenTask }) {
  const [mode, setMode] = useState('focus');
  const [focusMinutes, setFocusMinutes] = useState(25);
  const [seconds, setSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState('');
  const [completed, setCompleted] = useState(() => {
    try { return Number(localStorage.getItem('nova-flow-focus-sessions') || 0) || 0; } catch { return 0; }
  });
  const [notice, setNotice] = useState('');
  const endAt = useRef(null);
  const initial = mode === 'focus' ? focusMinutes * 60 : mode === 'short' ? 5 * 60 : 15 * 60;
  const selectedTask = tasks.find(task => task.id === selectedTaskId);
  const activeTasks = tasks.filter(task => task.status !== 'done');
  const progress = Math.min(100, Math.max(0, ((initial - seconds) / initial) * 100));
  const display = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;

  useEffect(() => {
    if (!running) return undefined;
    endAt.current = Date.now() + seconds * 1000;
    const timer = window.setInterval(() => {
      if (!endAt.current) return;
      const left = Math.max(0, Math.ceil((endAt.current - Date.now()) / 1000));
      setSeconds(left);
      if (left === 0) {
        endAt.current = null;
        setRunning(false);
        if (mode === 'focus') {
          setCompleted(previous => {
            const next = previous + 1;
            try { localStorage.setItem('nova-flow-focus-sessions', String(next)); } catch { /* storage is optional */ }
            return next;
          });
          setNotice(t('sessionComplete'));
        } else {
          setNotice(t('breakComplete'));
        }
      }
    }, 250);
    return () => window.clearInterval(timer);
  }, [running]);

  const chooseMode = nextMode => {
    setRunning(false);
    setMode(nextMode);
    setSeconds(nextMode === 'focus' ? focusMinutes * 60 : nextMode === 'short' ? 5 * 60 : 15 * 60);
    setNotice('');
  };
  const reset = () => { setRunning(false); setSeconds(initial); setNotice(''); };
  const startPause = () => { setNotice(''); setRunning(value => !value); };

  return <>
    <PageHeading eyebrow="DEEP WORK STUDIO" title={t('focusPageTitle')} subtitle={t('focusSubtitle')} />
    <div className="focus-layout">
      <section className="panel focus-timer-panel">
        <div className="focus-mode-switch">
          <button className={mode === 'focus' ? 'selected' : ''} onClick={() => chooseMode('focus')}><Timer size={15}/>{t('focusMode')}</button>
          <button className={mode === 'short' ? 'selected' : ''} onClick={() => chooseMode('short')}><Coffee size={15}/>{t('shortBreak')}</button>
          <button className={mode === 'long' ? 'selected' : ''} onClick={() => chooseMode('long')}><Coffee size={15}/>{t('longBreak')}</button>
        </div>
        {mode === 'focus' && <div className="focus-duration-picker"><span>{t('focusLength')}</span>{[25,50,90].map(minutes=><button key={minutes} className={focusMinutes===minutes?'selected':''} onClick={()=>{setRunning(false);setFocusMinutes(minutes);setSeconds(minutes*60);setNotice('');}}>{minutes} {t('minutes')}</button>)}</div>}
        <div className={`focus-clock ${mode}`} style={{'--focus-progress': `${progress}%`}}>
          <div className="focus-clock-inner">
            <span>{mode === 'focus' ? t('focusMode') : t('breakMode')}</span>
            <strong>{display}</strong>
            <small>{running ? (mode === 'focus' ? 'STAY IN THE FLOW' : 'TAKE A BREATH') : 'READY WHEN YOU ARE'}</small>
          </div>
        </div>
        <div className="focus-timer-actions">
          <button className="btn btn-primary focus-start" onClick={startPause}>{running ? <Pause size={17}/> : <Play size={17}/>} {running ? t('pauseTimer') : t('startTimer')}</button>
          <button className="btn btn-ghost focus-reset" onClick={reset}><RefreshCw size={16}/>{t('resetTimer')}</button>
        </div>
        {notice && <div className="focus-notice"><CheckCircle2 size={17}/>{notice}</div>}
        <p className="focus-tip"><Sparkles size={15}/>{t('focusTip')}</p>
      </section>
      <aside className="focus-side-column">
        <section className="panel focus-task-panel">
          <div className="section-kicker">YOUR NEXT MOVE</div>
          <h2>{t('chooseTask')}</h2>
          <select value={selectedTaskId} onChange={event => setSelectedTaskId(event.target.value)}>
            <option value="">{t('noTask')}</option>
            {activeTasks.map(task => <option key={task.id} value={task.id}>{task.title}</option>)}
          </select>
          {selectedTask ? <button className="focus-selected-task" onClick={() => onOpenTask(selectedTask)}><span className={`status-mini ${selectedTask.status}`}/><span><b>{selectedTask.title}</b><small>{projects.find(project => project.id === selectedTask.projectId)?.name || 'Personal'}</small></span><ChevronRight size={16}/></button> : <div className="focus-empty-task"><Target size={20}/><span>{t('noTask')}</span></div>}
        </section>
        <section className="panel focus-stats-panel">
          <div className="focus-stat-icon"><CheckCircle2 size={19}/></div>
          <div><span>{t('sessionsCompleted')}</span><strong>{completed}</strong></div>
          <small>25 MIN · DEEP WORK</small>
        </section>
        <section className="focus-quote-card"><div className="quote-orb"><Zap size={22}/></div><span>ONE THING AT A TIME</span><b>{t('focusTip')}</b></section>
      </aside>
    </div>
  </>;
}

function AnalyticsPage({ t, stats, tasks }) {
  const statusValues = STATUSES.map(status=>({status,count:tasks.filter(x=>x.status===status).length}));
  const total = tasks.length || 1;
  const priorityValues = PRIORITIES.map(priority=>({priority,count:tasks.filter(x=>x.priority===priority).length}));
  const weekLabels = Array.from({ length: 7 }, (_, i) => new Intl.DateTimeFormat(t('monthNames')[0] === 'يناير' ? 'ar-EG' : 'en-US', { weekday: 'short' }).format(new Date(`${addDays(i - 6)}T12:00:00`)));
  const sampleValues = Array.from({ length: 7 }, (_, i) => tasks.filter(x => x.createdAt === addDays(i - 6)).length);
  const sampleMax = Math.max(...sampleValues, 1);
  return <><PageHeading eyebrow="WORKSPACE INSIGHTS" title={t('analyticsTitle')} subtitle={t('analyticsSubtitle')}/>
    <div className="analytics-kpis"><StatCard icon={CheckCheck} label={t('tasksDone')} value={stats.done} note={t('completed')} trend="LIVE" tone="green"/><StatCard icon={ListTodo} label={t('totalTasks')} value={stats.total} note={t('createdTasks')} trend="LIVE" tone="violet"/><StatCard icon={Target} label={t('completion')} value={`${stats.rate}%`} note={t('thisWeek')} trend="LIVE" tone="cyan"/></div>
    <div className="analytics-grid"><section className="panel analytics-chart-panel"><div className="panel-heading"><div><div className="section-kicker">WEEKLY RHYTHM</div><h2>{t('activity')}</h2></div><span className="badge-soft">{t('thisWeek')}</span></div><div className="large-bars">{sampleValues.map((v,i)=><div className="large-bar-item" key={i}><div className="large-bar-track"><i style={{height:`${v ? Math.max(8, v/sampleMax*100) : 3}%`}}/><b>{v}</b></div><span>{weekLabels[i]}</span></div>)}</div></section>
      <section className="panel"><div className="panel-heading"><div><div className="section-kicker">TASK DISTRIBUTION</div><h2>{t('workload')}</h2></div></div><div className="distribution-list">{statusValues.map(x=><div className="distribution-row" key={x.status}><div className={`distribution-icon ${x.status}`}><CircleDot size={15}/></div><div className="distribution-main"><div><b>{t(x.status)}</b><span>{x.count}</span></div><div className="progress-track"><i className={x.status} style={{width:`${x.count/total*100}%`}}/></div></div></div>)}</div></section>
      <section className="panel priority-panel"><div className="panel-heading"><div><div className="section-kicker">FOCUS LEVEL</div><h2>{t('priorities')}</h2></div></div><div className="priority-summary">{priorityValues.map(x=><div className="priority-summary-row" key={x.priority}><span className={`priority-dot priority-${x.priority}`}/><b>{t(x.priority)}</b><div className="priority-summary-track"><i className={`priority-fill ${x.priority}`} style={{width:`${x.count/total*100}%`}}/></div><strong>{x.count}</strong></div>)}</div></section>
    </div>
  </>;
}

function SettingsPage({ t, theme, language, setTheme, setLanguage, exportJson, exportCsv, importRef, importJson, resetDemo }) {
  return <><PageHeading eyebrow="PERSONALIZE YOUR SPACE" title={t('settingsTitle')} subtitle={t('settingsSubtitle')}/>
    <div className="settings-layout"><div className="settings-main">
      <section className="panel settings-section"><div className="settings-section-heading"><div className="settings-icon violet"><Sun size={18}/></div><div><h2>{t('appearance')}</h2><p>{t('settingsSubtitle')}</p></div></div><div className="theme-options"><button className={`theme-option theme-preview-dark ${theme==='dark'?'selected':''}`} onClick={()=>setTheme('dark')}><span className="theme-preview"><i/><i/><i/><b/></span><span><b>{t('darkMode')}</b><small>Deep focus · Soft contrast</small></span>{theme==='dark'&&<Check size={17}/>}</button><button className={`theme-option theme-preview-light ${theme==='light'?'selected':''}`} onClick={()=>setTheme('light')}><span className="theme-preview"><i/><i/><i/><b/></span><span><b>{t('lightMode')}</b><small>Bright · Calm · Minimal</small></span>{theme==='light'&&<Check size={17}/>}</button></div></section>
      <section className="panel settings-section"><div className="settings-section-heading"><div className="settings-icon cyan"><Languages size={18}/></div><div><h2>{t('language')}</h2><p>{language==='en'?'Choose the language used across your workspace.':'اختر اللغة المستخدمة في مساحة العمل.'}</p></div></div><div className="language-options"><button className={language==='en'?'selected':''} onClick={()=>setLanguage('en')}><span className="language-flag">EN</span><span><b>English</b><small>Left to right</small></span>{language==='en'&&<Check size={17}/>}</button><button className={language==='ar'?'selected':''} onClick={()=>setLanguage('ar')}><span className="language-flag ar-flag">ع</span><span><b>العربية</b><small>من اليمين إلى اليسار</small></span>{language==='ar'&&<Check size={17}/>}</button></div></section>
      <section className="panel settings-section"><div className="settings-section-heading"><div className="settings-icon amber"><FileDown size={18}/></div><div><h2>{t('data')}</h2><p>{t('savedLocally')}</p></div></div><div className="data-actions"><button onClick={exportJson}><Download size={17}/><span><b>{t('exportJson')}</b><small>Keep a portable copy of your workspace</small></span><ChevronRight size={16}/></button><button onClick={exportCsv}><FileDown size={17}/><span><b>{t('exportCsv')}</b><small>Open your task list in a spreadsheet</small></span><ChevronRight size={16}/></button><button onClick={()=>importRef.current?.click()}><Upload size={17}/><span><b>{t('importData')}</b><small>Restore a previous NOVA backup</small></span><ChevronRight size={16}/></button><input ref={importRef} type="file" accept="application/json,.json" hidden onChange={importJson}/></div></section>
    </div><aside className="settings-aside"><div className="settings-aside-art"><div className="settings-orbit"><Sparkles size={29}/></div><span>MAKE SPACE</span><b>FOR YOUR<br/>NEXT IDEA.</b><small>NOVA TASKS · PERSONAL WORKSPACE</small></div><div className="panel reset-panel"><div className="reset-icon"><RotateCcw size={18}/></div><b>{t('resetData')}</b><p>{t('resetHint')}</p><button className="btn btn-danger" onClick={resetDemo}><RotateCcw size={15}/>{t('resetData')}</button></div></aside></div>
  </>;
}

function ModalShell({ title, subtitle, onClose, children, wide = false }) {
  return <div className="modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget) onClose();}}><div className={`modal-card ${wide?'modal-wide':''}`} role="dialog" aria-modal="true" aria-label={title}><div className="modal-heading"><div><div className="section-kicker">NOVA WORKSPACE</div><h2>{title}</h2>{subtitle&&<p>{subtitle}</p>}</div><button className="icon-btn" onClick={onClose}><X size={19}/></button></div>{children}</div></div>;
}
function TaskModal({ t, projects, onClose, onSubmit }) {
  const [title,setTitle]=useState(''); const [description,setDescription]=useState(''); const [projectId,setProjectId]=useState(projects[0]?.id||''); const [priority,setPriority]=useState('medium'); const [dueDate,setDueDate]=useState(addDays(2)); const [tags,setTags]=useState('');
  const submit = e=>{e.preventDefault();if(!title.trim())return;onSubmit({title:title.trim(),description:description.trim(),projectId,status:'todo',priority,dueDate,tags:tags.split(',').map(x=>x.trim()).filter(Boolean).slice(0,12)});};
  return <ModalShell title={t('newTask')} subtitle={t('taskTitlePlaceholder')} onClose={onClose}><form className="form-stack" onSubmit={submit}><label className="form-field"><span>{t('taskTitle')}</span><input autoFocus value={title} onChange={e=>setTitle(e.target.value)} placeholder={t('taskTitlePlaceholder')} required/></label><label className="form-field"><span>{t('description')}</span><textarea rows="3" value={description} onChange={e=>setDescription(e.target.value)} placeholder={t('descriptionPlaceholder')}/></label><label className="form-field"><span>{t('project')}</span><select value={projectId} onChange={e=>setProjectId(e.target.value)}><option value="">{t('selectProject')}</option>{projects.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></label><label className="form-field"><span>{t('tags')}</span><input value={tags} onChange={e=>setTags(e.target.value)} placeholder={t('tagsPlaceholder')}/></label><div className="form-row"><label className="form-field"><span>{t('priorityLabel')}</span><select value={priority} onChange={e=>setPriority(e.target.value)}>{PRIORITIES.map(p=><option key={p} value={p}>{t(p)}</option>)}</select></label><label className="form-field"><span>{t('dueDate')}</span><input type="date" value={dueDate} onChange={e=>setDueDate(e.target.value)}/></label></div><div className="modal-actions"><button type="button" className="btn btn-ghost" onClick={onClose}>{t('cancel')}</button><button type="submit" className="btn btn-primary"><Plus size={16}/>{t('create')}</button></div></form></ModalShell>;
}
function ProjectModal({ t, onClose, onSubmit, initialProject = null, onDelete }) {
  const [name,setName]=useState(initialProject?.name || '');
  const [description,setDescription]=useState(initialProject?.description || '');
  const [color,setColor]=useState(initialProject?.color || 'violet');
  const [status,setStatus]=useState(initialProject?.status || 'active');
  const editing = Boolean(initialProject);
  const submit=e=>{e.preventDefault();if(!name.trim())return;onSubmit({name:name.trim(),description:description.trim(),color,...(editing?{status}:{})});};
  return <ModalShell title={editing?t('editProject'):t('newProject')} subtitle={t('noProjectsHint')} onClose={onClose}><form className="form-stack" onSubmit={submit}><label className="form-field"><span>{t('projectName')}</span><input autoFocus value={name} onChange={e=>setName(e.target.value)} placeholder={t('projectNamePlaceholder')} maxLength={90} required/></label><label className="form-field"><span>{t('projectDescription')}</span><textarea rows="3" value={description} onChange={e=>setDescription(e.target.value)} placeholder={t('descriptionPlaceholder')} maxLength={600}/></label>{editing&&<label className="form-field"><span>{t('projectStatus')}</span><select value={status} onChange={e=>setStatus(e.target.value)}><option value="active">{t('active')}</option><option value="paused">{t('paused')}</option><option value="complete">{t('complete')}</option></select></label>}<div className="form-field"><span>{t('appearance')}</span><div className="color-choices">{COLORS.map(c=><button type="button" aria-label={c} key={c} className={`color-choice ${c} ${color===c?'chosen':''}`} onClick={()=>setColor(c)}>{color===c&&<Check size={14}/>}</button>)}</div></div><div className="modal-actions modal-actions-between">{editing&&<button type="button" className="btn btn-danger-ghost" onClick={onDelete}><Trash2 size={15}/>{t('deleteProject')}</button>}<div><button type="button" className="btn btn-ghost" onClick={onClose}>{t('cancel')}</button><button type="submit" className="btn btn-primary">{editing?<Check size={16}/>:<Plus size={16}/>} {editing?t('save'):t('createProject')}</button></div></div></form></ModalShell>;
}
function TaskDetailsModal({ t, task, projects, onClose, onUpdate, onDelete }) {
  const [title,setTitle]=useState(task.title);const [description,setDescription]=useState(task.description||'');const [status,setStatus]=useState(task.status);const [priority,setPriority]=useState(task.priority);const [dueDate,setDueDate]=useState(task.dueDate||'');const [projectId,setProjectId]=useState(task.projectId||'');const [tags,setTags]=useState((task.tags||[]).join(', '));
  const save=e=>{e.preventDefault();onUpdate(task.id,{title:title.trim(),description,status,priority,dueDate,projectId,tags:tags.split(',').map(x=>x.trim()).filter(Boolean).slice(0,12)});onClose();};
  return <ModalShell title={t('taskDetails')} subtitle={projects.find(p=>p.id===task.projectId)?.name||'Personal'} onClose={onClose} wide><form className="form-stack" onSubmit={save}><label className="form-field"><span>{t('taskTitle')}</span><input value={title} onChange={e=>setTitle(e.target.value)} required/></label><label className="form-field"><span>{t('description')}</span><textarea rows="4" value={description} onChange={e=>setDescription(e.target.value)}/></label><div className="form-row"><label className="form-field"><span>{t('status')}</span><select value={status} onChange={e=>setStatus(e.target.value)}>{STATUSES.map(s=><option key={s} value={s}>{t(s)}</option>)}</select></label><label className="form-field"><span>{t('priorityLabel')}</span><select value={priority} onChange={e=>setPriority(e.target.value)}>{PRIORITIES.map(p=><option key={p} value={p}>{t(p)}</option>)}</select></label></div><label className="form-field"><span>{t('project')}</span><select value={projectId} onChange={e=>setProjectId(e.target.value)}><option value="">{t('selectProject')}</option>{projects.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></label><label className="form-field"><span>{t('tags')}</span><input value={tags} onChange={e=>setTags(e.target.value)} placeholder={t('tagsPlaceholder')}/></label><label className="form-field"><span>{t('dueDate')}</span><input type="date" value={dueDate} onChange={e=>setDueDate(e.target.value)}/></label><div className="modal-actions modal-actions-between"><button type="button" className="btn btn-danger-ghost" onClick={()=>onDelete(task.id)}><Trash2 size={15}/>{t('delete')}</button><div><button type="button" className="btn btn-ghost" onClick={onClose}>{t('cancel')}</button><button type="submit" className="btn btn-primary"><Check size={16}/>{t('save')}</button></div></div></form></ModalShell>;
}

export default App;
