-- 008: "Niyə satılmadı?" — ləğv edilən müraciətin səbəbi (CRM: lost reason).
--  Yalnız status = 'cancelled' olanda dolu ola bilər; başqa statusa keçəndə tətbiq onu NULL edir.
ALTER TABLE leads ADD COLUMN IF NOT EXISTS lost_reason text;
ALTER TABLE leads DROP CONSTRAINT IF EXISTS leads_lost_reason_check;
ALTER TABLE leads ADD CONSTRAINT leads_lost_reason_check
  CHECK (lost_reason IS NULL OR lost_reason IN ('price', 'competitor', 'dates', 'no_answer', 'visa', 'changed_mind', 'other'));
