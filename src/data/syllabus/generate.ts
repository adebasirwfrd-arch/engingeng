import { DAYS, PROGRAM, SEMESTERS, type CourseDef } from "./catalog";
import { buildLessonContent } from "./lessons";
import {
  TASK_HREF,
  type GeneratedSession,
  type SyllabusTask,
  type SyllabusTaskType,
} from "./types";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function task(type: SyllabusTaskType, title: string): SyllabusTask {
  return { type, title, href: TASK_HREF[type] };
}

function packForCourse(
  course: CourseDef,
  week: number,
  topic: string
): {
  tasks: SyllabusTask[];
  assessment: GeneratedSession["assessment"];
  minutes: number;
} {
  const bias = course.skillBias;

  if (bias === "writing") {
    return {
      assessment: week >= 11 ? "exam" : week % 3 === 0 ? "assignment" : "attendance",
      minutes: 50,
      tasks: [
        task("writing_prompt", `Write: ${topic}`),
        task("grammar_lesson", "Edit with academic grammar checklist"),
        task("vocab_srs", "Activate 8 target academic words in the draft"),
      ],
    };
  }

  if (bias === "speaking") {
    return {
      assessment: week >= 11 ? "exam" : "assignment",
      minutes: 45,
      tasks: [
        task("speaking_prompt", `Speak: ${topic}`),
        task("vocab_srs", "Review speaking chunks / AWL cards"),
        task("writing_prompt", "Write one improvement note + 3 better phrases"),
      ],
    };
  }

  if (bias === "listening") {
    return {
      assessment: week === 12 ? "exam" : "attendance",
      minutes: 50,
      tasks: [
        task("listening_drill", `Listen & note: ${topic}`),
        task("speaking_prompt", "90-second oral summary from notes"),
        task("writing_prompt", "120-word written summary from notes"),
      ],
    };
  }

  if (bias === "grammar") {
    return {
      assessment: week % 4 === 0 ? "quiz" : "attendance",
      minutes: 45,
      tasks: [
        task("grammar_lesson", `Grammar for production: ${topic}`),
        task("vocab_srs", "Drill related grammar/vocab cards"),
        task("writing_prompt", "Write 6 corrected academic example sentences"),
        task("speaking_prompt", "Say 3 of the sentences aloud clearly"),
      ],
    };
  }

  if (bias === "vocab") {
    return {
      assessment: week % 3 === 0 ? "quiz" : "attendance",
      minutes: 40,
      tasks: [
        task("vocab_srs", `Active recall: ${topic}`),
        task("writing_prompt", "Use 8 target words in one paragraph"),
        task("speaking_prompt", "60-second talk using 5 target words"),
      ],
    };
  }

  // integrated
  return {
    assessment: week >= 10 ? "exam" : "assignment",
    minutes: 55,
    tasks: [
      task("mock_test", `Integrated set: ${topic}`),
      task("speaking_prompt", "Oral output from the set"),
      task("writing_prompt", "Written output from the set"),
    ],
  };
}

function labForWeek(
  semester: (typeof SEMESTERS)[number],
  week: number
): {
  course: CourseDef;
  topic: string;
  tasks: SyllabusTask[];
  assessment: GeneratedSession["assessment"];
  minutes: number;
} {
  const speaking =
    semester.courses.find((c) => c.skillBias === "speaking") ??
    semester.courses[2];
  const writing =
    semester.courses.find((c) => c.skillBias === "writing") ??
    semester.courses[3];

  return {
    course: writing,
    topic: `Week ${week} production lab: speak + write (${speaking.code} × ${writing.code})`,
    assessment: week % 6 === 0 ? "exam" : "assignment",
    minutes: 55,
    tasks: [
      task(
        "speaking_prompt",
        `Lab speaking: ${speaking.topics[week - 1]}`
      ),
      task(
        "writing_prompt",
        `Lab writing: ${writing.topics[week - 1]}`
      ),
      task("vocab_srs", "Clear due SRS cards before Sunday rest"),
    ],
  };
}

/** Build all 288 sessions in global unlock order. */
export function generateAllSessions(): GeneratedSession[] {
  const sessions: GeneratedSession[] = [];
  let sortOrder = 0;

  for (const semester of SEMESTERS) {
    const writingCourse = semester.courses.find((c) => c.skillBias === "writing");
    const speakingCourse = semester.courses.find((c) => c.skillBias === "speaking");

    for (let week = 1; week <= 12; week++) {
      for (let dayIndex = 0; dayIndex < DAYS.length; dayIndex++) {
        const day = DAYS[dayIndex];
        const isLab = dayIndex === 5;

        let course: CourseDef;
        let topic: string;
        let packed: ReturnType<typeof packForCourse>;

        if (isLab) {
          const lab = labForWeek(semester, week);
          course = lab.course;
          topic = lab.topic;
          packed = lab;
        } else if (dayIndex === 0) {
          // Monday: writing-weighted course
          course = writingCourse ?? semester.courses[0];
          topic = course.topics[week - 1];
          packed = packForCourse(course, week, topic);
        } else if (dayIndex === 1) {
          // Tuesday: speaking-weighted course
          course = speakingCourse ?? semester.courses[1];
          topic = course.topics[week - 1];
          packed = packForCourse(course, week, topic);
        } else if (dayIndex === 4) {
          // Friday: deep dive rotating across all courses
          course = semester.courses[(week - 1) % 4];
          topic = `${course.topics[week - 1]} (deep dive)`;
          packed = packForCourse(course, week, topic);
        } else {
          // Wed/Thu: remaining courses by rotation
          const rest = semester.courses.filter(
            (c) => c.code !== writingCourse?.code && c.code !== speakingCourse?.code
          );
          course =
            dayIndex === 2
              ? rest[0] ?? semester.courses[2]
              : rest[1] ?? semester.courses[3];
          topic = course.topics[week - 1];
          packed = packForCourse(course, week, topic);
        }

        const id = `S${semester.number}-W${pad(week)}-${day}-${course.code}`;
        const sessionKind = isLab ? "lab" : "class";
        const lesson = buildLessonContent(course, topic, week, sessionKind);
        sessions.push({
          id,
          sortOrder,
          semester: semester.number,
          week,
          day,
          dayIndex,
          courseCode: course.code,
          courseName: course.name,
          topic,
          objectives: [
            `Study the lecture input for: ${topic}`,
            "Pass the comprehension checks before practice",
            "Produce English output (speaking and/or writing)",
            `CEFR band target this semester: ${semester.cefr}`,
          ],
          materials: [
            `${PROGRAM.name}`,
            `Semester ${semester.number}: ${semester.title} (${semester.cefr})`,
            `${course.code} ${course.name}`,
            `Seminar: ${lesson.lectureTitle}`,
            `Input (${lesson.input.kind}, ~${lesson.input.wordCount} words)`,
            "Flow: Seminar input → Check → Production → Complete",
          ],
          requiredTasks: packed.tasks,
          lesson,
          estimatedMinutes: Math.min(
            75,
            packed.minutes + Math.min(28, lesson.studyMinutes)
          ),
          assessment: packed.assessment,
          sessionKind,
        });
        sortOrder += 1;
      }
    }
  }

  return sessions;
}

export function syllabusMeta() {
  const sessions = generateAllSessions();
  return {
    program: PROGRAM,
    semesters: SEMESTERS.map((s) => ({
      number: s.number,
      title: s.title,
      cefr: s.cefr,
      focus: s.focus,
      courses: s.courses.map((c) => ({
        code: c.code,
        name: c.name,
        skillBias: c.skillBias,
      })),
      sessionCount: sessions.filter((x) => x.semester === s.number).length,
    })),
    totalSessions: sessions.length,
  };
}
