import initSqlJs, { type Database } from "sql.js";

export async function createDatabase(): Promise<Database> {
  const SQL = await initSqlJs({
    locateFile: () => "/sql-wasm.wasm",
  });

  const db = new SQL.Database();

  db.run("PRAGMA foreign_keys = ON;");

  db.run(`
    CREATE TABLE departments (
      department_id INTEGER PRIMARY KEY,
      department_name TEXT NOT NULL UNIQUE,
      building TEXT
    );

    CREATE TABLE students (
      student_id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      enrollment_year INTEGER,
      department_id INTEGER,
      FOREIGN KEY (department_id)
        REFERENCES departments(department_id)
    );

    CREATE TABLE instructors (
      instructor_id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      department_id INTEGER,
      FOREIGN KEY (department_id)
        REFERENCES departments(department_id)
    );

    CREATE TABLE courses (
      course_id INTEGER PRIMARY KEY,
      title TEXT NOT NULL,
      credits INTEGER NOT NULL CHECK (credits > 0),
      department_id INTEGER NOT NULL,
      instructor_id INTEGER,
      FOREIGN KEY (department_id)
        REFERENCES departments(department_id),
      FOREIGN KEY (instructor_id)
        REFERENCES instructors(instructor_id)
    );

    CREATE TABLE enrollments (
      student_id INTEGER,
      course_id INTEGER,
      semester TEXT NOT NULL,
      grade REAL CHECK (grade >= 0 AND grade <= 20),
      PRIMARY KEY (student_id, course_id, semester),
      FOREIGN KEY (student_id)
        REFERENCES students(student_id),
      FOREIGN KEY (course_id)
        REFERENCES courses(course_id)
    );
  `);

  db.run(`
    INSERT INTO departments VALUES
      (1, 'Computer Science', 'Engineering Building'),
      (2, 'Mathematics', 'Science Building'),
      (3, 'Physics', 'Science Building'),
      (4, 'Electrical Engineering', 'Engineering Building');

    INSERT INTO students VALUES
      (1, 'Alice Johnson', 'alice@university.edu', 2023, 1),
      (2, 'Bob Smith', 'bob@university.edu', 2022, 2),
      (3, 'Charlie Brown', 'charlie@university.edu', 2023, 1),
      (4, 'Diana Miller', 'diana@university.edu', 2021, 3),
      (5, 'Ethan Wilson', 'ethan@university.edu', 2022, 2),
      (6, 'Fiona Davis', 'fiona@university.edu', 2024, 4),
      (7, 'George Taylor', 'george@university.edu', 2023, 1);

    INSERT INTO instructors VALUES
      (1, 'Dr. Anderson', 'anderson@university.edu', 1),
      (2, 'Dr. Roberts', 'roberts@university.edu', 2),
      (3, 'Dr. Wilson', 'wilson@university.edu', 3),
      (4, 'Dr. Thomas', 'thomas@university.edu', 4);

    INSERT INTO courses VALUES
      (1, 'Database Systems', 3, 1, 1),
      (2, 'Algorithms', 4, 1, 1),
      (3, 'Linear Algebra', 3, 2, 2),
      (4, 'Calculus', 4, 2, 2),
      (5, 'Classical Mechanics', 3, 3, 3),
      (6, 'Digital Logic', 3, 4, 4),
      (7, 'Operating Systems', 4, 1, 1);

    INSERT INTO enrollments VALUES
      (1, 1, 'Fall 2026', 18.5),
      (1, 2, 'Fall 2026', 17.0),
      (1, 7, 'Fall 2026', NULL),
      (2, 3, 'Fall 2026', 19.0),
      (2, 4, 'Fall 2026', 16.5),
      (3, 1, 'Fall 2026', 16.0),
      (3, 2, 'Fall 2026', 18.0),
      (4, 5, 'Fall 2026', 17.5),
      (5, 3, 'Fall 2026', 16.5),
      (5, 4, 'Fall 2026', 19.5),
      (6, 6, 'Fall 2026', 18.0),
      (7, 1, 'Fall 2026', 19.0),
      (7, 7, 'Fall 2026', NULL);
  `);

  return db;
}