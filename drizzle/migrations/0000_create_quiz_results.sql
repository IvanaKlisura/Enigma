CREATE TABLE public.quiz_results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  player_name text NOT NULL,
  score integer NOT NULL,
  correct_answers integer NOT NULL,
  duration_seconds integer NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT quiz_results_player_name_valid CHECK (char_length(btrim(player_name)) BETWEEN 1 AND 30),
  CONSTRAINT quiz_results_score_valid CHECK (score BETWEEN 0 AND 1200),
  CONSTRAINT quiz_results_correct_answers_valid CHECK (correct_answers BETWEEN 0 AND 8),
  CONSTRAINT quiz_results_duration_valid CHECK (duration_seconds BETWEEN 0 AND 160)
);

CREATE INDEX quiz_results_leaderboard_idx ON public.quiz_results (score DESC, duration_seconds ASC, created_at ASC);

GRANT SELECT, INSERT ON public.quiz_results TO anon, authenticated;
GRANT ALL ON public.quiz_results TO service_role;

ALTER TABLE public.quiz_results ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read quiz results" ON public.quiz_results
  FOR SELECT TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can submit quiz results" ON public.quiz_results
  FOR INSERT TO anon, authenticated
  WITH CHECK (true);

INSERT INTO public.quiz_results (id, player_name, score, correct_answers, duration_seconds, created_at) VALUES
  ('00000000-0000-0000-0000-000000000101', 'Ana Jovanović', 990, 7, 96, '2026-12-16T08:00:00Z'),
  ('00000000-0000-0000-0000-000000000102', 'Marko Petrović', 860, 6, 112, '2026-12-16T08:05:00Z'),
  ('00000000-0000-0000-0000-000000000103', 'Jovana Nikolić', 745, 6, 120, '2026-12-16T08:10:00Z'),
  ('00000000-0000-0000-0000-000000000104', 'Luka Stojanović', 620, 5, 130, '2026-12-16T08:15:00Z'),
  ('00000000-0000-0000-0000-000000000105', 'Teodora Ilić', 480, 4, 105, '2026-12-16T08:20:00Z');