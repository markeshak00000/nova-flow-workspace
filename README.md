# NOVA TASKS — Project & Task Workspace

A premium bilingual React workspace for planning projects, organizing tasks, tracking deadlines, and protecting time for focused work. The interface includes a dashboard, project management, a Kanban board, a monthly calendar, analytics, and a Pomodoro-style focus room.

> **Source-only package:** `node_modules/` and `dist/` are intentionally excluded. Install dependencies with `npm install`; GitHub Actions also installs dependencies and builds the website for GitHub Pages.

## Repository details

- **Recommended repository:** `nova-flow-workspace`
- **GitHub description:** `A polished bilingual React workspace for project planning, task tracking, Kanban workflows, deadlines, analytics, and focus sessions.`
- **Topics:** `react`, `vite`, `javascript`, `task-management`, `project-management`, `kanban`, `pomodoro`, `dashboard`, `rtl`, `responsive-design`

## Features

### Workspace
- Dashboard with live task totals, completion rate, active projects, focus tasks, and upcoming deadlines.
- Create, edit, pause, complete, and delete projects.
- Per-project color identity and live completion progress.
- Project deletion preserves associated tasks as personal tasks.

### Task management
- Create, edit, and delete tasks.
- Set title, description, project, workflow status, priority, due date, and comma-separated tags.
- Reassign an existing task to another project.
- Four Kanban columns: To do, In progress, In review, and Done.
- Native drag-and-drop between columns on desktop browsers.
- Search task titles, descriptions, project names, and tags; filter by status and priority.

### Planning and focus
- Monthly calendar with deadlines and clickable tasks.
- Analytics for completion, workload by status, priority distribution, and recent activity.
- Focus room with 25-minute focus sessions, 5-minute short breaks, 15-minute long breaks, pause/resume, and reset controls.
- Optional task selection during a focus session.
- Completed focus-session count saved locally.

### Personalization and data
- Arabic and English interface with RTL/LTR support.
- Dark and light themes.
- Automatic local saving in the current browser profile.
- Versioned JSON backup and restore (up to 5 MB).
- CSV export with spreadsheet formula-injection protection.
- Defensive validation of imported project/task arrays.
- Keyboard shortcuts: `Ctrl+K` / `Cmd+K` for search and `Esc` to close overlays.

## Tech stack

- React 19.3.1
- Vite 8.4.1 and `@vitejs/plugin-react` 6.3.1
- JavaScript (ES modules), HTML5, CSS3
- Lucide React 1.88.0
- Browser APIs: localStorage, FileReader, Blob, and native drag-and-drop

The dependency versions are pinned in `package.json`. Vite 8 requires Node.js 20.19+ or 22.12+; this project is configured for Node.js 22.

## Quick start (Windows)

1. Install Node.js 22 LTS from <https://nodejs.org/en/download/> (choose the Windows Installer `.msi`).
2. Keep the default installer options and finish setup. Close and reopen VS Code/Command Prompt after installation.
3. Extract the ZIP file. Open the extracted `nova-flow-workspace` folder in VS Code.
4. In VS Code choose **Terminal → New Terminal**.
5. Confirm installation:

   ```bash
   node -v
   npm -v
   ```

   Node should report version 22 or newer (at least 22.12 for this Vite version). npm should report version 10 or newer.

6. Install the project's libraries (the first install needs an internet connection). This creates `node_modules/` and a `package-lock.json` on your computer; keep the lock file in Git, but never upload the `node_modules/` folder:

   ```bash
   npm install
   ```

7. Start the local development server:

   ```bash
   npm run dev
   ```

8. Open the local address printed in the terminal (normally <http://localhost:5173>). Keep the terminal open while using the development server. Press `Ctrl+C` in the terminal to stop it.

## Create and check the production build

```bash
npm run build
npm run preview
```

The first command creates the production website in `dist/`. The second starts a local preview of that build. The `dist/` folder is generated automatically and should not be uploaded as source code for this workflow.

## Publish to GitHub using GitHub Desktop (beginner-friendly)

1. Create or sign in to your GitHub account at <https://github.com/>.
2. Install GitHub Desktop from <https://desktop.github.com/> and sign in with the same account.
3. Extract this ZIP to a normal folder, for example `Documents/nova-flow-workspace`.
4. In GitHub Desktop choose **File → Add Local Repository** and select the extracted project folder.
5. If GitHub Desktop says the folder is not a repository, choose **Create a Repository** and select this folder as the local path. Use `main` as the initial branch. Do not generate a second README, license, or `.gitignore`; those files are already included.
6. Review the files. The `.gitignore` file prevents `node_modules/`, `dist/`, local environment files, and editor folders from being committed.
7. Enter a summary such as `Initial NOVA TASKS release`, then click **Commit to main**.
8. Click **Publish repository**. Set the repository name to `nova-flow-workspace`, choose Public if you want the portfolio demo to be accessible without sign-in, and publish.
9. After publishing, GitHub Desktop can upload later changes with **Commit to main** followed by **Push origin**.

### Alternative: upload from the GitHub website

Create a new empty repository named `nova-flow-workspace`, then use **Add file → Upload files**. Upload the extracted project contents (including the hidden `.github` folder if your browser allows it). GitHub Desktop is recommended because the website uploader can make it easy to miss hidden workflow files. Without `.github/workflows/deploy.yml`, automatic deployment will not start.

## Turn on GitHub Pages

1. Open the `nova-flow-workspace` repository on GitHub.
2. Open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions** and save if prompted.
4. Open the **Actions** tab. The workflow named **Build and deploy NOVA TASKS** should start after pushing to `main`.
5. Open the running workflow and wait for both `build` and `deploy` jobs to show green checks. If one fails, open that job and read the first red error line.
6. Return to **Settings → Pages**. GitHub displays the published website URL there. It normally follows `https://YOUR-USERNAME.github.io/nova-flow-workspace/`.
7. Open that URL in a private/incognito window to verify the public version.

The included workflow runs `npm install`, `npm run build`, uploads `dist/`, and deploys it. It runs automatically on each push to `main` and can also be started manually from **Actions → Build and deploy NOVA TASKS → Run workflow**. GitHub's documentation recommends selecting GitHub Actions as the publishing source for custom build workflows: <https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site>.

## If you prefer terminal commands

Run these commands from the project folder after creating an empty GitHub repository named `nova-flow-workspace`:

```bash
git init
git add .
git commit -m "Initial NOVA TASKS release"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/nova-flow-workspace.git
git push -u origin main
```

Replace `YOUR-USERNAME` with the account's actual GitHub username.

## Important: `node_modules/` is not part of the upload

You do **not** need to upload `node_modules/`. It is generated by npm and may contain thousands of dependency files. The project includes `.gitignore`, which excludes it. Run `npm install` on your computer; GitHub Actions does the same on its build server. Never delete `package.json`; it is the list of dependencies and project commands.

## Data and privacy limitations

- This is a front-end application. It does not include a backend, real user accounts, a remote database, or cloud synchronization.
- Project and task data are saved in the current browser profile only. They are not automatically shared between devices or people.
- Use **Settings → Export backup (JSON)** before clearing browser data or moving to a different device.
- The starter workspace includes sample content to demonstrate the interface. Replace it with authentic examples before presenting it as a real completed client project.
- The person submitting this portfolio work should only claim design and code they personally completed and can explain.

## Project structure

```text
nova-flow-workspace/
├── .github/workflows/deploy.yml
├── docs/PORTFOLIO-ENTRY.md
├── public/favicon.svg
├── src/App.jsx
├── src/main.jsx
├── src/styles.css
├── .gitignore
├── .gitattributes
├── .nvmrc
├── index.html
├── LICENSE
├── package.json
├── README.md
├── RUN-NOVA.bat
├── BUILD-NOVA.bat
├── GITHUB-GUIDE-AR.txt
├── START-HERE.txt
└── vite.config.js
```

---

# NOVA TASKS بالعربية

تطبيق ويب متكامل لتنظيم المشاريع والمهام والمواعيد وجلسات التركيز، بواجهة عربية وإنجليزية وتصميم متجاوب.

## المميزات

- لوحة تحكم تعرض ملخص المهام والمشاريع ومعدل الإنجاز.
- إنشاء المشاريع وتعديلها وإيقافها مؤقتًا وإكمالها وحذفها.
- إنشاء المهام وتعديلها وحذفها ونقلها بين المشاريع.
- تحديد الحالة والأولوية وتاريخ التسليم والوسوم.
- لوحة Kanban مع السحب والإفلات على أجهزة الكمبيوتر.
- تقويم شهري للمواعيد.
- تحليلات لتوزيع المهام والأولويات والإنجاز.
- غرفة تركيز بمؤقت 25 دقيقة واستراحات 5 و15 دقيقة.
- العربية والإنجليزية، وRTL/LTR، والمظهر الداكن والفاتح.
- حفظ تلقائي محلي ونسخ احتياطي JSON وتصدير CSV.

## تشغيل التطبيق خطوة بخطوة

1. نزّلي Node.js 22 LTS من <https://nodejs.org/en/download/> واختاري Windows Installer إذا كان جهازك يعمل بويندوز.
2. بعد التثبيت افتحي VS Code، ثم افتحي مجلد المشروع المستخرج.
3. من القائمة اختاري **Terminal → New Terminal**.
4. اكتبي `node -v` ثم `npm -v` للتأكد من التثبيت.
5. اكتبي `npm install` لتنزيل المكتبات المطلوبة تلقائيًا. يحتاج ذلك إلى اتصال بالإنترنت في أول مرة.
6. اكتبي `npm run dev` لتشغيل الموقع محليًا.
7. افتحي العنوان الذي يظهر في التيرمنال، غالبًا `http://localhost:5173`.
8. لإنتاج نسخة نهائية اختاري `npm run build`.

على ويندوز يمكنكِ تشغيل `RUN-NOVA.bat` بالنقر المزدوج؛ سيتحقق من Node/npm، وينزّل المكتبات إذا لم تكن موجودة، ثم يشغّل التطبيق. ولإنشاء نسخة إنتاج استخدمي `BUILD-NOVA.bat`.

## رفع المشروع على GitHub

اسم المستودع الجديد: `nova-flow-workspace`.

الأبسط استخدام GitHub Desktop: ثبتيه، سجلي الدخول، افتحي مجلد المشروع من **File → Add Local Repository**، ثم أنشئي مستودعًا محليًا إذا طلب ذلك، وبعدها اختاري **Commit to main** ثم **Publish repository**. اجعلي المستودع Public لعرضه في معرض الأعمال. يوجد شرح مصور نصيًا لكل نقرة في `GITHUB-GUIDE-AR.txt`.

لا ترفعي `node_modules`؛ ملف `.gitignore` يستبعده. بعد الرفع افتحي **Settings → Pages** واختاري **GitHub Actions** كمصدر النشر. من تبويب **Actions** تابعي نجاح البناء والنشر، ثم انسخي رابط الموقع من إعدادات Pages.

## حدود التطبيق

التطبيق Front-End فقط، ويحفظ البيانات داخل المتصفح الحالي. لا يحتوي على خادم أو حسابات مستخدمين أو قاعدة بيانات سحابية أو مزامنة بين الأجهزة.
