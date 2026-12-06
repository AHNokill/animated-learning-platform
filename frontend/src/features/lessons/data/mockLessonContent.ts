import type { Chapter } from "../types";

export const mockLessonContent: Record<string, Chapter[]> = {
  "database-fundamentals": [
    // CHAPTER 1
    {
      id: "db-chapter-1",
      title: "Introduction to Databases",
      lessons: [
        {
          id: "db-lesson-1",
          title: "What is a Database?",
          blocks: [
            {
              id: "db-1-text-1",
              type: "text",
              heading: "What is a database?",
              content:
                "A database is an organized collection of data that can be stored, accessed, managed, and updated efficiently.\n\nConsider a university. It needs to store information about students, courses, instructors, departments, and grades. A database provides a structured way to manage all this information.",
            },
            {
              id: "db-1-image-1",
              type: "image",
              src: "https://placehold.co/1200x500?text=Database+Architecture",
              alt: "Database architecture illustration",
              caption: "A simplified illustration of a database system.",
            },
            {
              id: "db-1-text-2",
              type: "text",
              heading: "Why do we need databases?",
              content:
                "Applications generate and process enormous amounts of data. Without an organized system, storing and retrieving this information becomes difficult.\n\nDatabases help us organize information, retrieve specific records, reduce unnecessary duplication, maintain consistency, and control access to information.",
            },
            {
              id: "db-1-quiz-1",
              type: "quiz",
              question: "What is the primary purpose of a database?",
              options: [
                "To execute computer programs",
                "To organize and manage data",
                "To design user interfaces",
                "To connect computers to the internet",
              ],
              correctOption: 1,
              explanation:
                "A database organizes data so it can be efficiently stored, retrieved, and managed.",
            },
          ],
        },
        {
          id: "db-lesson-2",
          title: "The Learning Path",
          blocks: [
            {
              id: "db-2-text-1",
              type: "text",
              heading: "What will you learn?",
              content:
                "This course introduces the fundamental concepts of database systems.\n\nWe begin with database architecture and the relational model. Then we study keys, integrity constraints, relational algebra, and SQL.\n\nFinally, we explore database design, functional dependencies, normalization, transactions, concurrency control, indexing, and query processing.",
            },
            {
              id: "db-2-quiz-1",
              type: "quiz",
              question:
                "Which language is commonly used to query relational databases?",
              options: ["HTML", "SQL", "CSS", "TCP"],
              correctOption: 1,
              explanation:
                "SQL is the standard language used to define, query, and manipulate relational databases.",
            },
          ],
        },
      ],
    },

    // CHAPTER 2
    {
      id: "db-chapter-2",
      title: "Database Management Systems",
      lessons: [
        {
          id: "db-lesson-3",
          title: "What is a DBMS?",
          blocks: [
            {
              id: "db-3-text-1",
              type: "text",
              heading: "Database Management Systems",
              content:
                "A Database Management System (DBMS) is software that allows users and applications to create, manage, and interact with databases.\n\nA DBMS provides an interface between the database and its users. It handles data storage, retrieval, modification, security, concurrency, and recovery.",
            },
            {
              id: "db-3-text-2",
              type: "text",
              heading: "Database vs DBMS",
              content:
                "A database is the organized collection of data itself. A DBMS is the software used to manage that data.\n\nFor example, the University Database contains information about students and courses. SQLite is the DBMS that allows us to interact with it.",
            },
            {
              id: "db-3-quiz-1",
              type: "quiz",
              question: "Which statement best describes a DBMS?",
              options: [
                "It is the data stored in a database",
                "It is software used to manage databases",
                "It is a programming language",
                "It is a computer network",
              ],
              correctOption: 1,
              explanation:
                "A DBMS is the software responsible for managing and providing access to databases.",
            },
          ],
        },
        {
          id: "db-lesson-4",
          title: "Database Architecture",
          blocks: [
            {
              id: "db-4-text-1",
              type: "text",
              heading: "The three-schema architecture",
              content:
                "Database systems can be described using three levels of abstraction.\n\nThe external level describes how individual users view the data.\n\nThe conceptual level describes the overall logical structure of the database, including entities, relationships, and constraints.\n\nThe internal level describes how data is physically stored.",
            },
            {
              id: "db-4-text-2",
              type: "text",
              heading: "Data independence",
              content:
                "Data independence is the ability to change the schema at one level without requiring changes at the next higher level.\n\nPhysical data independence allows changes to physical storage without changing the conceptual schema.\n\nLogical data independence allows changes to the conceptual schema without requiring changes to every external view.",
            },
            {
              id: "db-4-quiz-1",
              type: "quiz",
              question:
                "Which level describes the physical organization of stored data?",
              options: [
                "External level",
                "Conceptual level",
                "Internal level",
                "Application level",
              ],
              correctOption: 2,
              explanation:
                "The internal level describes physical storage structures and access methods.",
            },
          ],
        },
      ],
    },

    // CHAPTER 3
    {
      id: "db-chapter-3",
      title: "The Relational Model",
      lessons: [
        {
          id: "db-lesson-5",
          title: "Relations, Tuples, and Attributes",
          blocks: [
            {
              id: "db-5-text-1",
              type: "text",
              heading: "The relational model",
              content:
                "The relational model represents data using relations, which are commonly displayed as tables.\n\nA relation consists of tuples and attributes. A tuple represents a single record, while an attribute represents a property of that record.\n\nFor example, a Students relation may contain student_id, name, email, and enrollment_year.",
            },
            {
              id: "db-5-text-2",
              type: "text",
              heading: "Relation schema and instance",
              content:
                "A relation schema describes the structure of a relation, including its name and attributes.\n\nFor example:\n\nStudents(student_id, name, email, enrollment_year)\n\nA relation instance is the actual collection of tuples stored in the relation at a particular moment.",
            },
            {
              id: "db-5-quiz-1",
              type: "quiz",
              question:
                "In a relational table, what does a tuple represent?",
              options: [
                "A column",
                "A single record",
                "A database",
                "A data type",
              ],
              correctOption: 1,
              explanation:
                "A tuple represents one record in a relation.",
            },
          ],
        },
        {
          id: "db-lesson-6",
          title: "Properties of Relations",
          blocks: [
            {
              id: "db-6-text-1",
              type: "text",
              heading: "Important properties",
              content:
                "In the classical relational model, a relation is a set of tuples.\n\nEach attribute has a domain, which defines the set of allowed values for that attribute.\n\nEach tuple has the same set of attributes, and duplicate tuples are not permitted in a mathematical relation. The order of tuples and attributes is not conceptually significant.",
            },
            {
              id: "db-6-text-2",
              type: "text",
              heading: "NULL values",
              content:
                "A NULL value represents missing, unknown, or inapplicable information.\n\nNULL is not the same as zero, an empty string, or false.\n\nSQL uses three-valued logic when NULL values are involved: TRUE, FALSE, and UNKNOWN.",
            },
            {
              id: "db-6-quiz-1",
              type: "quiz",
              question: "Which statement about NULL is correct?",
              options: [
                "NULL is always equal to zero",
                "NULL is an empty string",
                "NULL represents missing or unknown information",
                "NULL is the same as FALSE",
              ],
              correctOption: 2,
              explanation:
                "NULL represents missing, unknown, or inapplicable information.",
            },
          ],
        },
      ],
    },

    // CHAPTER 4
    {
      id: "db-chapter-4",
      title: "Keys and Integrity Constraints",
      lessons: [
        {
          id: "db-lesson-7",
          title: "Superkeys and Candidate Keys",
          blocks: [
            {
              id: "db-7-text-1",
              type: "text",
              heading: "Why do we need keys?",
              content:
                "A database often contains many records with similar information. We need a reliable way to identify individual tuples.\n\nA superkey is a set of one or more attributes that uniquely identifies every tuple in a relation.\n\nA candidate key is a minimal superkey. This means that removing any attribute from it causes it to lose its uniqueness property.",
            },
            {
              id: "db-7-text-2",
              type: "text",
              heading: "Example",
              content:
                "Consider a Students relation:\n\nStudents(student_id, national_id, name, email)\n\nSuppose student_id, national_id, and email are each unique.\n\nEach of these attributes can be a candidate key. A combination such as (student_id, name) is also a superkey, but it is not a candidate key because student_id alone is sufficient.",
            },
            {
              id: "db-7-quiz-1",
              type: "quiz",
              question:
                "What distinguishes a candidate key from a superkey?",
              options: [
                "A candidate key must contain every attribute",
                "A candidate key is a minimal superkey",
                "A candidate key may contain duplicate values",
                "A candidate key must be a foreign key",
              ],
              correctOption: 1,
              explanation:
                "A candidate key is a superkey with no unnecessary attributes.",
            },
          ],
        },
        {
          id: "db-lesson-8",
          title: "Primary Keys and Foreign Keys",
          blocks: [
            {
              id: "db-8-text-1",
              type: "text",
              heading: "Primary keys",
              content:
                "A primary key is the candidate key selected to identify tuples in a relation.\n\nPrimary key values must be unique and cannot be NULL.\n\nFor example, student_id can be the primary key of the Students table.",
            },
            {
              id: "db-8-text-2",
              type: "text",
              heading: "Foreign keys",
              content:
                "A foreign key is an attribute or group of attributes that references a candidate key, usually the primary key, of another relation.\n\nFor example, Students.department_id references Departments.department_id.\n\nReferential integrity ensures that a non-NULL foreign key value refers to an existing referenced record.",
            },
            {
              id: "db-8-quiz-1",
              type: "quiz",
              question:
                "What does a foreign key primarily enforce?",
              options: [
                "Unique values in every column",
                "Referential integrity between relations",
                "Faster query execution",
                "Physical data independence",
              ],
              correctOption: 1,
              explanation:
                "Foreign keys help ensure that references between related tables remain valid.",
            },
          ],
        },
        {
          id: "db-lesson-9",
          title: "Integrity Constraints",
          blocks: [
            {
              id: "db-9-text-1",
              type: "text",
              heading: "Maintaining valid data",
              content:
                "Integrity constraints are rules that restrict the values stored in a database.\n\nCommon constraints include domain constraints, key constraints, entity integrity, and referential integrity.\n\nSQL also provides constraints such as NOT NULL, UNIQUE, CHECK, PRIMARY KEY, and FOREIGN KEY.",
            },
            {
              id: "db-9-text-2",
              type: "text",
              heading: "Example",
              content:
                "In our University Database, the credits attribute of a course must be positive.\n\nA CHECK constraint can enforce this rule:\n\nCHECK (credits > 0)\n\nSimilarly, a student's email can be required to be unique using a UNIQUE constraint.",
            },
            {
              id: "db-9-quiz-1",
              type: "quiz",
              question:
                "Which SQL constraint can enforce that credits must be positive?",
              options: [
                "UNIQUE",
                "CHECK",
                "FOREIGN KEY",
                "DEFAULT",
              ],
              correctOption: 1,
              explanation:
                "CHECK allows a condition to be enforced on values stored in a column.",
            },
          ],
        },
      ],
    },

    // CHAPTER 5
    {
      id: "db-chapter-5",
      title: "Relational Algebra",
      lessons: [
        {
          id: "db-lesson-10",
          title: "Fundamental Operations",
          blocks: [
            {
              id: "db-10-text-1",
              type: "text",
              heading: "What is relational algebra?",
              content:
                "Relational algebra is a procedural query language for the relational model.\n\nIt defines a collection of operations that take one or more relations as input and produce a relation as output.\n\nIt provides a mathematical foundation for understanding relational queries and query processing.",
            },
            {
              id: "db-10-text-2",
              type: "text",
              heading: "Selection and projection",
              content:
                "Selection chooses tuples that satisfy a condition. It is commonly represented by the symbol σ.\n\nFor example, selecting students from department 1:\n\nσ department_id = 1 (Students)\n\nProjection chooses specific attributes. It is represented by π.\n\nFor example, retrieving student names:\n\nπ name (Students)",
            },
            {
              id: "db-10-quiz-1",
              type: "quiz",
              question:
                "Which relational algebra operation selects specific columns?",
              options: [
                "Selection",
                "Projection",
                "Union",
                "Difference",
              ],
              correctOption: 1,
              explanation:
                "Projection selects attributes (columns) from a relation.",
            },
          ],
        },
        {
          id: "db-lesson-11",
          title: "Set Operations and Joins",
          blocks: [
            {
              id: "db-11-text-1",
              type: "text",
              heading: "Set operations",
              content:
                "Relational algebra includes set operations such as union, intersection, and difference.\n\nFor union, intersection, and difference, the input relations must be union-compatible: they must have compatible schemas and corresponding attribute domains.",
            },
            {
              id: "db-11-text-2",
              type: "text",
              heading: "Joins",
              content:
                "A join combines related tuples from two relations.\n\nA theta join combines tuples that satisfy a specified condition. An equijoin uses equality conditions. A natural join automatically matches attributes with the same names and compatible domains, removing duplicate copies of the join attributes.",
            },
            {
              id: "db-11-quiz-1",
              type: "quiz",
              question:
                "What is the purpose of a join operation?",
              options: [
                "To delete tuples",
                "To combine related tuples from relations",
                "To rename a relation",
                "To create a new database",
              ],
              correctOption: 1,
              explanation:
                "Joins combine tuples from multiple relations based on a relationship or condition.",
            },
          ],
        },
      ],
    },

    // CHAPTER 6
    {
      id: "db-chapter-6",
      title: "SQL Fundamentals",
      lessons: [
        {
          id: "db-lesson-12",
          title: "Introduction to SQL",
          blocks: [
            {
              id: "db-12-text-1",
              type: "text",
              heading: "What is SQL?",
              content:
                "SQL stands for Structured Query Language. It is widely used to define, query, and manipulate relational databases.\n\nSQL allows us to create tables, insert records, update existing information, delete records, and retrieve data.",
            },
            {
              id: "db-12-text-2",
              type: "text",
              heading: "Your first query",
              content:
                "The SELECT statement retrieves information from a table.\n\nFor example:\n\nSELECT *\nFROM students;\n\nThe asterisk means that all columns should be returned.\n\nYou can also select specific attributes:\n\nSELECT name, email\nFROM students;",
            },
            {
              id: "db-12-quiz-1",
              type: "quiz",
              question:
                "What does SELECT * FROM students retrieve?",
              options: [
                "Only the student names",
                "All columns from the students table",
                "All tables in the database",
                "Only the first student",
              ],
              correctOption: 1,
              explanation:
                "The asterisk selects all columns from the specified table.",
            },
          ],
        },
        {
          id: "db-lesson-13",
          title: "Filtering and Sorting Data",
          blocks: [
            {
              id: "db-13-text-1",
              type: "text",
              heading: "WHERE and ORDER BY",
              content:
                "The WHERE clause filters rows based on a condition.\n\nSELECT *\nFROM students\nWHERE department_id = 1;\n\nThe ORDER BY clause sorts the returned rows.\n\nSELECT name, enrollment_year\nFROM students\nORDER BY enrollment_year DESC;\n\nDESC sorts in descending order, while ASC sorts in ascending order.",
            },
            {
              id: "db-13-text-2",
              type: "text",
              heading: "DISTINCT and LIMIT",
              content:
                "DISTINCT removes duplicate rows from the query result.\n\nSELECT DISTINCT department_id\nFROM students;\n\nLIMIT restricts the number of rows returned. It is supported by SQLite and several other database systems, although syntax varies across SQL dialects.",
            },
            {
              id: "db-13-quiz-1",
              type: "quiz",
              question:
                "Which clause filters rows based on a condition?",
              options: [
                "ORDER BY",
                "WHERE",
                "GROUP BY",
                "SELECT",
              ],
              correctOption: 1,
              explanation:
                "WHERE specifies the condition that rows must satisfy to appear in the result.",
            },
          ],
        },
        {
          id: "db-lesson-14",
          title: "SQL Playground",
          blocks: [
            {
              id: "db-14-text-1",
              type: "text",
              heading: "Practice with the University Database",
              content:
                "Now you can experiment with SQL using a real database.\n\nThe playground contains tables for students, departments, instructors, courses, and enrollments.\n\nTry selecting records, filtering rows, sorting results, and combining multiple conditions.",
            },
            {
              id: "db-14-playground-1",
              type: "playground",
              playgroundId: "intro-sql-playground",
            },
          ],
        },
      ],
    },

    // CHAPTER 7
    {
      id: "db-chapter-7",
      title: "Advanced SQL",
      lessons: [
        {
          id: "db-lesson-15",
          title: "Aggregate Functions and Grouping",
          blocks: [
            {
              id: "db-15-text-1",
              type: "text",
              heading: "Aggregate functions",
              content:
                "Aggregate functions calculate a single result from multiple rows.\n\nCommon aggregate functions include COUNT, SUM, AVG, MIN, and MAX.\n\nFor example:\n\nSELECT COUNT(*)\nFROM students;\n\nThis query returns the number of student records.",
            },
            {
              id: "db-15-text-2",
              type: "text",
              heading: "GROUP BY and HAVING",
              content:
                "GROUP BY divides rows into groups based on one or more attributes. Aggregate functions can then be applied to each group.\n\nSELECT department_id, COUNT(*)\nFROM students\nGROUP BY department_id;\n\nHAVING filters groups after aggregation, while WHERE filters individual rows before grouping.",
            },
            {
              id: "db-15-quiz-1",
              type: "quiz",
              question:
                "Which clause filters groups after aggregation?",
              options: [
                "WHERE",
                "ORDER BY",
                "HAVING",
                "LIMIT",
              ],
              correctOption: 2,
              explanation:
                "HAVING applies conditions to groups created by GROUP BY.",
            },
          ],
        },
        {
          id: "db-lesson-16",
          title: "Joins and Subqueries",
          blocks: [
            {
              id: "db-16-text-1",
              type: "text",
              heading: "Joining tables",
              content:
                "Relational databases often distribute information across multiple tables.\n\nA JOIN allows us to combine related information.\n\nFor example:\n\nSELECT students.name, departments.department_name\nFROM students\nJOIN departments\nON students.department_id = departments.department_id;\n\nThis query retrieves each student's name together with their department name.",
            },
            {
              id: "db-16-text-2",
              type: "text",
              heading: "Subqueries",
              content:
                "A subquery is a query nested inside another SQL statement.\n\nFor example:\n\nSELECT name\nFROM students\nWHERE department_id = (\n  SELECT department_id\n  FROM departments\n  WHERE department_name = 'Computer Science'\n);\n\nThe inner query retrieves the department identifier, which is then used by the outer query.",
            },
            {
              id: "db-16-quiz-1",
              type: "quiz",
              question:
                "What does an INNER JOIN return?",
              options: [
                "Every possible combination of rows",
                "Only matching rows from both relations",
                "Only unmatched rows",
                "Only rows from the left table",
              ],
              correctOption: 1,
              explanation:
                "An INNER JOIN returns rows for which the join condition is satisfied.",
            },
          ],
        },
      ],
    },

    // CHAPTER 8
    {
      id: "db-chapter-8",
      title: "Entity-Relationship Modeling",
      lessons: [
        {
          id: "db-lesson-17",
          title: "Entities, Attributes, and Relationships",
          blocks: [
            {
              id: "db-17-text-1",
              type: "text",
              heading: "Conceptual database design",
              content:
                "Before creating database tables, we need to understand what information the system must represent.\n\nThe Entity-Relationship (ER) model is a conceptual modeling tool used to describe entities, their attributes, and relationships between them.",
            },
            {
              id: "db-17-text-2",
              type: "text",
              heading: "Entities and attributes",
              content:
                "An entity represents a distinguishable real-world object or concept, such as a student, course, or department.\n\nAn attribute describes a property of an entity. For example, a Student entity may have student_id, name, and email attributes.\n\nAn entity set is a collection of entities of the same type.",
            },
            {
              id: "db-17-quiz-1",
              type: "quiz",
              question:
                "In an ER model, what does an attribute represent?",
              options: [
                "A relationship between entities",
                "A property of an entity",
                "A database transaction",
                "A SQL query",
              ],
              correctOption: 1,
              explanation:
                "Attributes describe properties of entities or relationships.",
            },
          ],
        },
        {
          id: "db-lesson-18",
          title: "Cardinality and Participation",
          blocks: [
            {
              id: "db-18-text-1",
              type: "text",
              heading: "Relationship cardinality",
              content:
                "Relationships describe associations between entity sets.\n\nCommon cardinality ratios include one-to-one (1:1), one-to-many (1:N), and many-to-many (M:N).\n\nFor example, a department may have many students, while each student belongs to at most one department in our simplified university model.",
            },
            {
              id: "db-18-text-2",
              type: "text",
              heading: "Participation constraints",
              content:
                "Participation describes whether every entity must participate in a relationship.\n\nTotal participation means every entity in the entity set must participate in at least one relationship instance.\n\nPartial participation means participation is optional for some entities.",
            },
            {
              id: "db-18-quiz-1",
              type: "quiz",
              question:
                "A student can enroll in many courses, and each course can have many students. What is this relationship?",
              options: [
                "One-to-one",
                "One-to-many",
                "Many-to-many",
                "No relationship",
              ],
              correctOption: 2,
              explanation:
                "Both entity sets can participate in multiple relationship instances.",
            },
          ],
        },
      ],
    },

    // CHAPTER 9
    {
      id: "db-chapter-9",
      title: "Functional Dependencies",
      lessons: [
        {
          id: "db-lesson-19",
          title: "Understanding Functional Dependencies",
          blocks: [
            {
              id: "db-19-text-1",
              type: "text",
              heading: "What is a functional dependency?",
              content:
                "A functional dependency describes a constraint between sets of attributes in a relation.\n\nFor attribute sets X and Y, the dependency X → Y means that whenever two tuples agree on all attributes in X, they must also agree on all attributes in Y.\n\nWe say that X functionally determines Y.",
            },
            {
              id: "db-19-text-2",
              type: "text",
              heading: "Example",
              content:
                "Consider a Students relation where student_id uniquely identifies a student.\n\nstudent_id → name, email, enrollment_year\n\nThis means that two student records with the same student_id must have the same name, email, and enrollment year.",
            },
            {
              id: "db-19-quiz-1",
              type: "quiz",
              question:
                "What does X → Y mean?",
              options: [
                "Y uniquely determines X",
                "X functionally determines Y",
                "X and Y must be equal",
                "X and Y cannot appear together",
              ],
              correctOption: 1,
              explanation:
                "X → Y means that the value of X uniquely determines the value of Y.",
            },
          ],
        },
        {
          id: "db-lesson-20",
          title: "Attribute Closure and Candidate Keys",
          blocks: [
            {
              id: "db-20-text-1",
              type: "text",
              heading: "Attribute closure",
              content:
                "The closure of an attribute set X, written X⁺, is the set of all attributes that can be functionally determined by X using a given set of functional dependencies.\n\nClosure is useful for checking whether an attribute set is a superkey and for finding candidate keys.",
            },
            {
              id: "db-20-text-2",
              type: "text",
              heading: "Finding candidate keys",
              content:
                "An attribute set X is a superkey if its closure contains every attribute of the relation.\n\nA candidate key is a minimal superkey.\n\nTo find candidate keys, we calculate attribute closures and check whether any unnecessary attributes can be removed.",
            },
            {
              id: "db-20-quiz-1",
              type: "quiz",
              question:
                "If X⁺ contains every attribute of relation R, what can we conclude?",
              options: [
                "X is a superkey of R",
                "X must be a foreign key",
                "X must be a single attribute",
                "R has no candidate keys",
              ],
              correctOption: 0,
              explanation:
                "An attribute set whose closure contains all attributes is a superkey.",
            },
          ],
        },
      ],
    },

    // CHAPTER 10
    {
      id: "db-chapter-10",
      title: "Database Normalization",
      lessons: [
        {
          id: "db-lesson-21",
          title: "Why Normalization?",
          blocks: [
            {
              id: "db-21-text-1",
              type: "text",
              heading: "Problems with poor database design",
              content:
                "Poorly designed relations can introduce redundant information and data anomalies.\n\nAn insertion anomaly occurs when some information cannot be inserted without unrelated information.\n\nAn update anomaly occurs when the same fact must be updated in multiple places.\n\nA deletion anomaly occurs when deleting one record unintentionally removes other useful information.",
            },
            {
              id: "db-21-text-2",
              type: "text",
              heading: "Normalization",
              content:
                "Normalization is the process of organizing relations to reduce redundancy and undesirable anomalies.\n\nIt uses formal principles based on functional dependencies and other constraints to guide database decomposition.",
            },
            {
              id: "db-21-quiz-1",
              type: "quiz",
              question:
                "Which problem occurs when the same fact must be updated in multiple records?",
              options: [
                "Insertion anomaly",
                "Update anomaly",
                "Deletion anomaly",
                "Concurrency anomaly",
              ],
              correctOption: 1,
              explanation:
                "An update anomaly occurs when redundant copies of the same fact must be updated consistently.",
            },
          ],
        },
        {
          id: "db-lesson-22",
          title: "Normal Forms",
          blocks: [
            {
              id: "db-22-text-1",
              type: "text",
              heading: "First and Second Normal Forms",
              content:
                "First Normal Form (1NF) requires attributes to contain atomic values according to the relational model's chosen domains, rather than repeating groups or nested collections.\n\nSecond Normal Form (2NF) requires the relation to be in 1NF and every non-prime attribute to be fully functionally dependent on every candidate key. In particular, partial dependencies on a proper subset of a candidate key are not allowed.",
            },
            {
              id: "db-22-text-2",
              type: "text",
              heading: "Third Normal Form and BCNF",
              content:
                "Third Normal Form (3NF) requires that for every nontrivial functional dependency X → A, either X is a superkey or A is a prime attribute.\n\nBoyce-Codd Normal Form (BCNF) requires the determinant of every nontrivial functional dependency to be a superkey.\n\nBCNF is stricter than 3NF.",
            },
            {
              id: "db-22-quiz-1",
              type: "quiz",
              question:
                "Which normal form is stricter than Third Normal Form?",
              options: ["1NF", "2NF", "BCNF", "None of them"],
              correctOption: 2,
              explanation:
                "BCNF imposes a stronger condition on the determinants of nontrivial functional dependencies.",
            },
          ],
        },
      ],
    },

    // CHAPTER 11
    {
      id: "db-chapter-11",
      title: "Transactions and Concurrency Control",
      lessons: [
        {
          id: "db-lesson-23",
          title: "Database Transactions and ACID",
          blocks: [
            {
              id: "db-23-text-1",
              type: "text",
              heading: "What is a transaction?",
              content:
                "A transaction is a logical unit of database work consisting of one or more operations.\n\nConsider transferring money between two bank accounts. The system must subtract money from one account and add it to another. These operations should be treated as one logical unit.",
            },
            {
              id: "db-23-text-2",
              type: "text",
              heading: "The ACID properties",
              content:
                "Atomicity means a transaction happens completely or not at all.\n\nConsistency means a transaction preserves database constraints and valid states.\n\nIsolation means concurrent transactions should behave according to the isolation guarantees of the system.\n\nDurability means committed changes survive subsequent failures, subject to the system's guarantees.",
            },
            {
              id: "db-23-quiz-1",
              type: "quiz",
              question:
                "Which ACID property ensures that a transaction happens completely or not at all?",
              options: [
                "Consistency",
                "Isolation",
                "Atomicity",
                "Durability",
              ],
              correctOption: 2,
              explanation:
                "Atomicity ensures that a transaction's operations are treated as an indivisible unit.",
            },
          ],
        },
        {
          id: "db-lesson-24",
          title: "Concurrency and Serializability",
          blocks: [
            {
              id: "db-24-text-1",
              type: "text",
              heading: "Concurrent transactions",
              content:
                "Database systems often execute multiple transactions at the same time to improve performance and resource utilization.\n\nHowever, interleaving operations can cause incorrect results if transactions interfere with one another.\n\nConcurrency control techniques coordinate these operations while preserving correctness.",
            },
            {
              id: "db-24-text-2",
              type: "text",
              heading: "Serializability",
              content:
                "A schedule describes the order in which operations from multiple transactions execute.\n\nA schedule is conflict-serializable if it is conflict-equivalent to some serial schedule.\n\nOne way to test conflict serializability is to construct a precedence graph. If the graph is acyclic, the schedule is conflict-serializable.",
            },
            {
              id: "db-24-quiz-1",
              type: "quiz",
              question:
                "What does an acyclic precedence graph indicate?",
              options: [
                "The schedule is conflict-serializable",
                "The database has no indexes",
                "Every transaction has failed",
                "The schedule contains no operations",
              ],
              correctOption: 0,
              explanation:
                "A schedule is conflict-serializable if and only if its precedence graph is acyclic.",
            },
          ],
        },
      ],
    },

    // CHAPTER 12
    {
      id: "db-chapter-12",
      title: "Indexing and Query Processing",
      lessons: [
        {
          id: "db-lesson-25",
          title: "Database Indexing",
          blocks: [
            {
              id: "db-25-text-1",
              type: "text",
              heading: "Why do we need indexes?",
              content:
                "When a database searches for a record without an appropriate index, it may need to examine many or all records in a table.\n\nAn index is an auxiliary data structure that helps the DBMS locate records more efficiently.\n\nIndexes can improve read performance, but they require storage and introduce overhead when records are inserted, updated, or deleted.",
            },
            {
              id: "db-25-text-2",
              type: "text",
              heading: "B+ Trees",
              content:
                "B+ Trees are balanced tree structures commonly used for database indexes.\n\nInternal nodes guide searches, while leaf nodes contain search-key entries and references to records or data pages, depending on the implementation.\n\nLeaf nodes are typically linked, which makes range queries efficient.",
            },
            {
              id: "db-25-quiz-1",
              type: "quiz",
              question:
                "What is a major advantage of a B+ Tree index?",
              options: [
                "It eliminates the need for storage",
                "It supports efficient searches and range queries",
                "It prevents all database errors",
                "It makes every query constant time",
              ],
              correctOption: 1,
              explanation:
                "B+ Trees support efficient search operations and ordered range scans.",
            },
          ],
        },
        {
          id: "db-lesson-26",
          title: "Query Processing and Optimization",
          blocks: [
            {
              id: "db-26-text-1",
              type: "text",
              heading: "How does a DBMS execute a query?",
              content:
                "When a SQL query is submitted, the DBMS parses and validates it, translates it into an internal representation, and considers possible execution strategies.\n\nThe query optimizer chooses an execution plan based on estimated costs and available information such as indexes and statistics.",
            },
            {
              id: "db-26-text-2",
              type: "text",
              heading: "Query execution plans",
              content:
                "An execution plan describes how the DBMS intends to execute a query.\n\nIt may include table scans, index scans, joins, sorting, and aggregation operations.\n\nUnderstanding execution plans helps database developers identify expensive operations and improve query performance.",
            },
            {
              id: "db-26-quiz-1",
              type: "quiz",
              question:
                "What is the main responsibility of a query optimizer?",
              options: [
                "To design the user interface",
                "To choose an efficient query execution plan",
                "To create user accounts",
                "To encrypt every database record",
              ],
              correctOption: 1,
              explanation:
                "The query optimizer evaluates possible execution strategies and selects an efficient plan.",
            },
          ],
        },
      ],
    },
  ],

  // SEGMENT TREES COURSE — PRESERVED
  "segment-trees": [
    {
      id: "st-chapter-1",
      title: "Introduction",
      lessons: [
        {
          id: "st-lesson-1",
          title: "Welcome to Segment Trees",
          blocks: [
            {
              id: "st-1-text-1",
              type: "text",
              heading: "The range query problem",
              content:
                "Imagine an array where you frequently need to calculate the sum of elements within a range.\n\nRecalculating every query from scratch takes O(n) time. Can we do better?",
            },
            {
              id: "st-1-text-2",
              type: "text",
              heading: "The solution",
              content:
                "A Segment Tree organizes array intervals into a binary tree. This structure allows us to answer range queries and perform updates efficiently.",
            },
            {
              id: "st-1-animation-1",
              type: "animation",
              animationId: "segment-tree-introduction",
            },
            {
              id: "st-1-quiz-1",
              type: "quiz",
              question:
                "What is the typical time complexity of a Segment Tree range sum query?",
              options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
              correctOption: 1,
              explanation:
                "A Segment Tree answers range queries in O(log n) time because it visits only a logarithmic number of relevant nodes.",
            },
          ],
        },
        {
          id: "st-lesson-2",
          title: "What you will learn",
          blocks: [
            {
              id: "st-2-text-1",
              type: "text",
              heading: "The learning path",
              content:
                "We will build a Segment Tree from scratch and explore its structure.\n\nYou will learn tree construction, range queries, point updates, and how to analyze their time complexity.",
            },
            {
              id: "st-2-playground-1",
              type: "playground",
              playgroundId: "segment-tree-code-playground",
            },
          ],
        },
      ],
    },
  ],
};