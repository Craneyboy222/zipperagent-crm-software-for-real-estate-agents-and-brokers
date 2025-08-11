CREATE INDEX idx_users_email ON Users(email);
CREATE INDEX idx_properties_realtor_id ON Properties(realtor_id);
CREATE INDEX idx_leads_property_id ON Leads(property_id);
CREATE INDEX idx_campaigns_user_id ON Campaigns(user_id);
CREATE INDEX idx_newsletters_user_id ON Newsletters(user_id);
CREATE INDEX idx_demos_user_id ON Demos(user_id);
CREATE INDEX idx_idxsettings_user_id ON IDXSettings(user_id);