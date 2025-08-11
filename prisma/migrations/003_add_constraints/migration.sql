ALTER TABLE Users ADD CONSTRAINT chk_role CHECK (role IN ('admin', 'realtor', 'buyer'));
ALTER TABLE Properties ADD CONSTRAINT chk_status CHECK (status IN ('available', 'sold', 'pending'));
ALTER TABLE Leads ADD CONSTRAINT chk_status CHECK (status IN ('new', 'contacted', 'converted'));
ALTER TABLE Campaigns ADD CONSTRAINT chk_type CHECK (type IN ('email', 'sms', 'social'));
ALTER TABLE Campaigns ADD CONSTRAINT chk_status CHECK (status IN ('active', 'paused', 'completed'));
ALTER TABLE Newsletters ADD CONSTRAINT chk_sent_date CHECK (sent_date IS NULL OR sent_date <= NOW());
ALTER TABLE Demos ADD CONSTRAINT chk_status CHECK (status IN ('scheduled', 'completed', 'cancelled'));