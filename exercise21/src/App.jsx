const stats = [
  { label: 'Average Grade', value: '88%', icon: '📊' },
  { label: 'Courses', value: '3', icon: '📚' },
  { label: 'Study Hours', value: '45h', icon: '⏰' },
  { label: 'Assignments', value: '12', icon: '✍️' },
]

const courses = [
  {
    title: 'React Fundamentals',
    progress: 75,
    nextLesson: 'Components & Props',
    instructor: 'Sarah Wilson',
  },
  {
    title: 'JavaScript Advanced',
    progress: 45,
    nextLesson: 'Async/Await',
    instructor: 'Mike Johnson',
  },
  {
    title: 'UI/UX Design',
    progress: 90,
    nextLesson: 'Color Theory',
    instructor: 'Emily Chen',
  },
]

const assignments = [
  {
    title: 'Build a Todo App',
    course: 'React Fundamentals',
    status: 'pending',
    due: '2024-03-20',
  },
  {
    title: 'API Integration',
    course: 'JavaScript Advanced',
    status: 'completed',
    due: '2024-03-18',
  },
  {
    title: 'Design System',
    course: 'UI/UX Design',
    status: 'in-progress',
    due: '2024-03-25',
  },
]

const announcements = [
  {
    title: 'New Course Available',
    description: 'Check out our new TypeScript course!',
    time: '2 hours ago',
  },
  {
    title: 'Maintenance Notice',
    description: 'Platform updates scheduled for tonight',
    time: '5 hours ago',
  },
]

const statusStyles = {
  pending: 'bg-red-100 text-red-600',
  completed: 'bg-green-100 text-green-600',
  'in-progress': 'bg-yellow-100 text-yellow-700',
}

const statusLabels = {
  pending: 'Pending',
  completed: 'Completed',
  'in-progress': 'In progress',
}

function App() {
  return (
    <main className="min-h-screen bg-slate-50 p-4 font-sans sm:p-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="flex items-center justify-between rounded-2xl bg-white p-6 shadow-sm">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Welcome back, Student!
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Here&apos;s what&apos;s happening with your courses today.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              aria-label="Notifications"
              className="relative rounded-full p-2 text-xl hover:bg-slate-100"
            >
              <span aria-hidden="true">🔔</span>
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
            </button>
            <div
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-purple-500 font-semibold text-white"
              aria-label="Student profile"
            >
              S
            </div>
          </div>
        </header>

        <section
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          aria-label="Study statistics"
        >
          {stats.map((stat) => (
            <article
              key={stat.label}
              className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm"
            >
              <span className="text-2xl" aria-hidden="true">
                {stat.icon}
              </span>
              <div>
                <p className="text-xs font-medium text-slate-500">
                  {stat.label}
                </p>
                <p className="text-xl font-bold text-slate-900">{stat.value}</p>
              </div>
            </article>
          ))}
        </section>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <section
            className="rounded-2xl bg-white p-6 shadow-sm lg:col-span-2"
            aria-labelledby="course-progress-title"
          >
            <h2
              id="course-progress-title"
              className="mb-4 text-lg font-bold text-slate-900"
            >
              Course Progress
            </h2>
            <div className="space-y-4">
              {courses.map((course) => (
                <article
                  key={course.title}
                  className="rounded-xl bg-slate-50 p-4"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="font-semibold text-slate-800">
                      {course.title}
                    </h3>
                    <span className="text-sm font-medium text-slate-500">
                      {course.progress}%
                    </span>
                  </div>
                  <div
                    className="mb-2 h-2 w-full overflow-hidden rounded-full bg-slate-200"
                    role="progressbar"
                    aria-label={`${course.title} progress`}
                    aria-valuemin="0"
                    aria-valuemax="100"
                    aria-valuenow={course.progress}
                  >
                    <div
                      className="h-full rounded-full bg-pink-500 transition-all duration-300"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>Next: {course.nextLesson}</span>
                    <span>{course.instructor}</span>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <aside className="space-y-6">
            <section
              className="rounded-2xl bg-white p-6 shadow-sm"
              aria-labelledby="assignments-title"
            >
              <h2
                id="assignments-title"
                className="mb-4 text-lg font-bold text-slate-900"
              >
                Upcoming Assignments
              </h2>
              <div className="divide-y divide-slate-100">
                {assignments.map((item) => (
                  <article
                    key={item.title}
                    className="flex items-start justify-between py-3 first:pt-0 last:pb-0"
                  >
                    <div>
                      <h3 className="text-sm font-semibold text-slate-800">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-500">{item.course}</p>
                    </div>
                    <div className="text-right">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-medium ${statusStyles[item.status]}`}
                      >
                        {statusLabels[item.status]}
                      </span>
                      <p className="mt-1 text-[11px] text-slate-400">
                        Due {item.due}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section
              className="rounded-2xl bg-white p-6 shadow-sm"
              aria-labelledby="announcements-title"
            >
              <h2
                id="announcements-title"
                className="mb-4 text-lg font-bold text-slate-900"
              >
                Announcements
              </h2>
              <div className="space-y-4">
                {announcements.map((item) => (
                  <article
                    key={item.title}
                    className="border-l-4 border-pink-500 pl-3"
                  >
                    <h3 className="text-sm font-semibold text-slate-800">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600">
                      {item.description}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-400">
                      {item.time}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </div>
    </main>
  )
}

export default App
