-- 007: "Səyahət qur" müraciətləri (B2C: aviabilet + otel + avtomobil bir müraciətdə).
--  - leads.type-a 'trip' əlavə olunur. Belə müraciət agentliyə bağlı deyil (agency_id NULL) və
--    B2B → Müraciətlər → "Sayt müraciətləri" bölməsində görünür. Tərkibi item (jsonb) sahəsindədir.
ALTER TABLE leads DROP CONSTRAINT IF EXISTS leads_type_check;
ALTER TABLE leads ADD CONSTRAINT leads_type_check CHECK (type IN ('offer', 'callback', 'selection', 'trip'));
