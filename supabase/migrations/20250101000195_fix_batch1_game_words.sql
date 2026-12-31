-- Two Class 2-3 games taught something wrong.
--
-- Sentence Builder (Class 3) accepts any subject with any verb from its word
-- bank, and the bank mixed "She"/"He" with plural verbs, so "She bark." was
-- celebrated as correct. Every subject now agrees with every verb.
update games_catalog
set params = replace(replace(params::text,
      '"pos": "pronoun", "word": "She"', '"pos": "pronoun", "word": "They"'),
      '"pos": "pronoun", "word": "He"', '"pos": "pronoun", "word": "We"')::jsonb
where engine = 'sentence-grammar' and class_num = 3;

-- First Day At School (Class 2) showed a chair and expected the word "class".
update games_catalog
set params = replace(params::text, '{"e": "🪑", "w": "class"}', '{"e": "🪑", "w": "chair"}')::jsonb
where engine = 'quest' and class_num = 2 and params->>'generator' = 'word-match';
