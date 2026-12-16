ALTER TABLE public.quiz_results DROP CONSTRAINT quiz_results_score_valid;

ALTER TABLE public.quiz_results
  ADD CONSTRAINT quiz_results_score_valid CHECK (score BETWEEN 0 AND 1600);