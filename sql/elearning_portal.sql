drop database if exists elearning_portal;
create database elearning_portal;
use elearning_portal;

create table users (
  user_id int auto_increment primary key,
  name varchar(100) not null,
  email varchar(150) not null unique,
  password varchar(255) not null,
  role enum('admin','teacher','student') default 'student',
  created_at timestamp default current_timestamp
);

create table courses (
  course_id int auto_increment primary key,
  teacher_id int not null,
  title varchar(200) not null,
  description text,
  category varchar(100),
  created_at timestamp default current_timestamp,
  foreign key (teacher_id) references users(user_id)
);

create table lessons (
  lesson_id int auto_increment primary key,
  course_id int not null,
  title varchar(200) not null,
  content text,
  video_url varchar(255),
  created_at timestamp default current_timestamp,
  foreign key (course_id) references courses(course_id)
);

create table enrollments (
  enroll_id int auto_increment primary key,
  student_id int not null,
  course_id int not null,
  enrolled_at timestamp default current_timestamp,
  foreign key (student_id) references users(user_id),
  foreign key (course_id) references courses(course_id)
);

create table assignments (
  assign_id int auto_increment primary key,
  course_id int not null,
  title varchar(200) not null,
  description text,
  due_date date,
  foreign key (course_id) references courses(course_id)
);

create table submissions (
  submission_id int auto_increment primary key,
  assign_id int not null,
  student_id int not null,
  submitted_file varchar(255),
  grade decimal(5,2),
  submitted_at timestamp default current_timestamp,
  foreign key (assign_id) references assignments(assign_id),
  foreign key (student_id) references users(user_id)
);

create table feedback (
  feedback_id int auto_increment primary key,
  student_id int not null,
  course_id int not null,
  rating int check (rating between 1 and 5),
  comment text,
  created_at timestamp default current_timestamp,
  foreign key (student_id) references users(user_id),
  foreign key (course_id) references courses(course_id)
);

create table announcements (
  announce_id int auto_increment primary key,
  course_id int not null,
  title varchar(200) not null,
  message text,
  created_at timestamp default current_timestamp,
  foreign key (course_id) references courses(course_id)
);

insert into users (name, email, password, role) values
('Admin User','admin@elearn.org','$2a$08$hash1','admin'),
('Prof. Smith','smith@elearn.org','$2a$08$hash2','teacher'),
('Alice Johnson','alice@elearn.org','$2a$08$hash3','student'),
('Bob White','bob@elearn.org','$2a$08$hash4','student');

insert into courses (teacher_id, title, description, category) values
(2, 'Intro to Python', 'Learn Python basics and OOP concepts.', 'Programming'),
(2, 'Database Design', 'Learn SQL and relational modeling.', 'Databases');

insert into lessons (course_id, title, content, video_url) values
(1, 'Python Basics', 'Introduction to syntax and data types.', 'https://example.com/python1'),
(1, 'OOP Concepts', 'Classes and Objects explained.', 'https://example.com/python2'),
(2, 'ER Diagrams', 'Understanding entity relationships.', 'https://example.com/db1'),
(2, 'Normalization', 'Breaking data into smaller logical units.', 'https://example.com/db2');

insert into enrollments (student_id, course_id) values
(3, 1),
(3, 2),
(4, 1);

insert into assignments (course_id, title, description, due_date) values
(1, 'Python Project', 'Create a small Python calculator.', '2025-11-20'),
(2, 'Database Schema', 'Design schema for a library system.', '2025-11-25');

insert into submissions (assign_id, student_id, submitted_file, grade) values
(1, 3, 'calc_project.zip', 95.5),
(2, 4, 'library_schema.pdf', 88.0);

insert into feedback (student_id, course_id, rating, comment) values
(3, 1, 5, 'Excellent course!'),
(4, 2, 4, 'Good coverage of topics.');

insert into announcements (course_id, title, message) values
(1, 'Assignment Reminder', 'Submit your project before 20th Nov.'),
(2, 'Extra Lecture', 'SQL session scheduled on 15th Nov.');

create view course_summary as
select 
  c.course_id,
  c.title,
  c.category,
  u.name as teacher_name,
  count(e.enroll_id) as total_students,
  avg(f.rating) as avg_rating
from courses c
join users u on c.teacher_id = u.user_id
left join enrollments e on c.course_id = e.course_id
left join feedback f on c.course_id = f.course_id
group by c.course_id, c.title, c.category, u.name;

create view student_progress as
select 
  sub.student_id,
  u.name as student_name,
  c.course_id,
  c.title as course_title,
  count(sub.submission_id) as assignments_done,
  avg(sub.grade) as avg_grade
from submissions sub
join users u on sub.student_id = u.user_id
join assignments a on sub.assign_id = a.assign_id
join courses c on a.course_id = c.course_id
group by sub.student_id, u.name, c.course_id, c.title;

create procedure add_enrollment(p_student_id int, p_course_id int)
begin
  if exists (select 1 from enrollments where student_id=p_student_id and course_id=p_course_id) then
    signal sqlstate '45000' set message_text = 'Student already enrolled';
  else
    insert into enrollments (student_id, course_id) values (p_student_id, p_course_id);
  end if;
end;

create procedure add_feedback(p_student_id int, p_course_id int, p_rating int, p_comment text)
begin
  if exists (select 1 from feedback where student_id=p_student_id and course_id=p_course_id) then
    update feedback set rating=p_rating, comment=p_comment, created_at=now()
    where student_id=p_student_id and course_id=p_course_id;
  else
    insert into feedback (student_id, course_id, rating, comment)
    values (p_student_id, p_course_id, p_rating, p_comment);
  end if;
end;

create index idx_user_role on users(role);
create index idx_course_teacher on courses(teacher_id);
create index idx_enroll_course on enrollments(course_id);
create index idx_feedback_course on feedback(course_id);
create index idx_lesson_course on lessons(course_id);
