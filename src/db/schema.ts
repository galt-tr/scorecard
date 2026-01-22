import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core';

// Players table
export const players = sqliteTable('players', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  ghinNumber: text('ghin_number'),
  handicapIndex: real('handicap_index'),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
});

// Courses table
export const courses = sqliteTable('courses', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  location: text('location'),
  slopeRating: integer('slope_rating'),
  courseRating: real('course_rating'),
});

// Holes table
export const holes = sqliteTable('holes', {
  id: text('id').primaryKey(),
  courseId: text('course_id').notNull().references(() => courses.id),
  number: integer('number').notNull(),
  par: integer('par').notNull(),
  handicap: integer('handicap'),
  yardage: integer('yardage'),
  teeColor: text('tee_color'),
});

// Rounds table
export const rounds = sqliteTable('rounds', {
  id: text('id').primaryKey(),
  courseId: text('course_id').notNull().references(() => courses.id),
  playerId: text('player_id').notNull().references(() => players.id),
  date: integer('date', { mode: 'timestamp' }).notNull(),
  teeColor: text('tee_color'),
  totalScore: integer('total_score'),
  differential: real('differential'),
  notes: text('notes'),
});

// Hole scores table
export const holeScores = sqliteTable('hole_scores', {
  id: text('id').primaryKey(),
  roundId: text('round_id').notNull().references(() => rounds.id),
  holeNumber: integer('hole_number').notNull(),
  strokes: integer('strokes').notNull(),
  putts: integer('putts'),
  fairwayHit: integer('fairway_hit', { mode: 'boolean' }),
  gir: integer('gir', { mode: 'boolean' }),
  penalties: integer('penalties'),
});

// Sim sessions table (for Awesome Golf imports)
export const simSessions = sqliteTable('sim_sessions', {
  id: text('id').primaryKey(),
  playerId: text('player_id').notNull().references(() => players.id),
  date: integer('date', { mode: 'timestamp' }).notNull(),
  club: text('club'),
  avgBallSpeed: real('avg_ball_speed'),
  avgCarry: real('avg_carry'),
  avgSpinRate: real('avg_spin_rate'),
  avgSpinAxis: real('avg_spin_axis'),
  avgClubPath: real('avg_club_path'),
  shotCount: integer('shot_count'),
  rawCsv: text('raw_csv'),
});
