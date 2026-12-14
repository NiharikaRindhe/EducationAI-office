-- Identify the product feature that initiated an AI call independently of
-- its model tier. For example, AI Tutor can use either chat or vision, while
-- simulations can also use those tiers and must not appear in Tutor reports.
alter table ai_usage_log
  add column if not exists feature text;

create index if not exists ai_usage_log_feature_created_at_idx
  on ai_usage_log (feature, created_at)
  where feature is not null;
