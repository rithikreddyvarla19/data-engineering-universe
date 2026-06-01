create table if not exists users (
  id varchar(36) primary key,
  email varchar(255) unique not null,
  display_name varchar(120) not null default 'Learner',
  daily_hours double precision not null default 3,
  created_at timestamp not null default current_timestamp
);

create table if not exists lesson_progress (
  id varchar(36) primary key,
  user_id varchar(36) not null references users(id) on delete cascade,
  lesson_id varchar(80) not null,
  track_id varchar(80) not null,
  hours_completed double precision not null default 0,
  mastery_score integer not null default 0,
  last_studied_at timestamp not null default current_timestamp,
  constraint uq_user_lesson unique (user_id, lesson_id)
);

create index if not exists idx_lesson_progress_user on lesson_progress(user_id);
create index if not exists idx_lesson_progress_track on lesson_progress(track_id);

create table if not exists progress_events (
  id varchar(36) primary key,
  user_id varchar(36) not null references users(id) on delete cascade,
  track_id varchar(80) not null,
  lesson_id varchar(80) not null,
  event_type varchar(40) not null default 'study',
  hours double precision not null default 1,
  score integer,
  notes text,
  created_at timestamp not null default current_timestamp
);

create index if not exists idx_progress_events_user on progress_events(user_id);
create index if not exists idx_progress_events_created_at on progress_events(created_at);

create table if not exists quiz_attempts (
  id varchar(36) primary key,
  user_id varchar(36) not null references users(id) on delete cascade,
  lesson_id varchar(80) not null,
  score integer not null,
  missed_topics text not null default '',
  created_at timestamp not null default current_timestamp
);
