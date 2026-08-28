CREATE TABLE public.medicines (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  generic_name text,
  brand_name text,
  strength text,
  dosage_form text,
  manufacturer text,
  instructions text,
  warnings text,
  translations jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.medicines TO anon;
GRANT SELECT ON public.medicines TO authenticated;
GRANT ALL ON public.medicines TO service_role;
ALTER TABLE public.medicines ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Medicine catalog is readable by everyone"
  ON public.medicines FOR SELECT USING (true);

CREATE INDEX medicines_name_idx ON public.medicines (lower(name));
CREATE INDEX medicines_generic_idx ON public.medicines (lower(generic_name));
CREATE INDEX medicines_brand_idx ON public.medicines (lower(brand_name));

CREATE TABLE public.user_settings (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES auth.users ON DELETE CASCADE UNIQUE,
  preferred_language text NOT NULL DEFAULT 'en',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.user_settings TO authenticated;
GRANT ALL ON public.user_settings TO service_role;
ALTER TABLE public.user_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users manage their own settings"
  ON public.user_settings FOR ALL TO authenticated
  USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE TABLE public.scan_history (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid REFERENCES auth.users ON DELETE CASCADE,
  medicine_id uuid REFERENCES public.medicines ON DELETE SET NULL,
  detected_text text,
  confidence_score numeric,
  language_used text NOT NULL DEFAULT 'en',
  scan_status text NOT NULL DEFAULT 'confirmed',
  scanned_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT INSERT ON public.scan_history TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.scan_history TO authenticated;
GRANT ALL ON public.scan_history TO service_role;
ALTER TABLE public.scan_history ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users read their own scan history"
  ON public.scan_history FOR SELECT TO authenticated
  USING (auth.uid() = user_id);
CREATE POLICY "Users save their own scans"
  ON public.scan_history FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id OR user_id IS NULL);
CREATE POLICY "Anonymous prototype scans can be saved"
  ON public.scan_history FOR INSERT TO anon
  WITH CHECK (user_id IS NULL);
CREATE POLICY "Users delete their own scan history"
  ON public.scan_history FOR DELETE TO authenticated
  USING (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_medicines_updated_at BEFORE UPDATE ON public.medicines
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_user_settings_updated_at BEFORE UPDATE ON public.user_settings
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

INSERT INTO public.medicines (name, generic_name, brand_name, strength, dosage_form, manufacturer, instructions, warnings, translations) VALUES
('Paracetamol', 'Paracetamol (Acetaminophen)', 'Crocin', '500 mg', 'Tablet', 'GSK', 'Take 1 tablet up to three times a day after food.', 'Do not exceed 4 grams in 24 hours. Avoid alcohol.', '{"hi":{"name":"पैरासिटामोल","dosage_form":"गोली"},"kn":{"name":"ಪ್ಯಾರಸಿಟಮಾಲ್","dosage_form":"ಮಾತ್ರೆ"}}'),
('Amoxicillin', 'Amoxicillin', 'Mox', '500 mg', 'Capsule', 'Ranbaxy', 'Take 1 capsule three times a day. Complete the full course.', 'Avoid if allergic to penicillin.', '{"hi":{"name":"एमोक्सिसिलिन","dosage_form":"कैप्सूल"},"kn":{"name":"ಅಮಾಕ್ಸಿಸಿಲಿನ್","dosage_form":"ಕ್ಯಾಪ್ಸೂಲ್"}}'),
('Azithromycin', 'Azithromycin', 'Azithral', '500 mg', 'Tablet', 'Alembic', 'Take 1 tablet once daily, one hour before food, for 3 days.', 'May cause stomach upset. Tell your doctor about heart rhythm problems.', '{"hi":{"name":"एज़िथ्रोमाइसिन","dosage_form":"गोली"},"kn":{"name":"ಅಜಿಥ್ರೊಮೈಸಿನ್","dosage_form":"ಮಾತ್ರೆ"}}'),
('Cetirizine', 'Cetirizine Hydrochloride', 'Cetzine', '10 mg', 'Tablet', 'Dr Reddys', 'Take 1 tablet at night.', 'May cause drowsiness. Do not drive after taking.', '{"hi":{"name":"सेटिरिज़िन","dosage_form":"गोली"},"kn":{"name":"ಸೆಟಿರಿಜಿನ್","dosage_form":"ಮಾತ್ರೆ"}}'),
('Metformin', 'Metformin Hydrochloride', 'Glycomet', '500 mg', 'Tablet', 'USV', 'Take 1 tablet twice daily with meals.', 'Report persistent nausea or muscle pain to your doctor.', '{"hi":{"name":"मेटफॉर्मिन","dosage_form":"गोली"},"kn":{"name":"ಮೆಟ್‌ಫಾರ್ಮಿನ್","dosage_form":"ಮಾತ್ರೆ"}}'),
('Glimepiride', 'Glimepiride', 'Amaryl', '2 mg', 'Tablet', 'Sanofi', 'Take 1 tablet before breakfast.', 'Can cause low blood sugar. Keep glucose handy.', '{"hi":{"name":"ग्लिमेपिराइड","dosage_form":"गोली"},"kn":{"name":"ಗ್ಲಿಮೆಪಿರೈಡ್","dosage_form":"ಮಾತ್ರೆ"}}'),
('Insulin Glargine', 'Insulin Glargine', 'Lantus', '100 IU/mL', 'Injection', 'Sanofi', 'Inject once daily at the same time, as advised by your doctor.', 'Store in a refrigerator. Never share needles.', '{"hi":{"name":"इंसुलिन ग्लार्जिन","dosage_form":"इंजेक्शन"},"kn":{"name":"ಇನ್ಸುಲಿನ್ ಗ್ಲಾರ್ಜಿನ್","dosage_form":"ಚುಚ್ಚುಮದ್ದು"}}'),
('Atorvastatin', 'Atorvastatin Calcium', 'Atorva', '10 mg', 'Tablet', 'Zydus', 'Take 1 tablet at night.', 'Report unexplained muscle pain to your doctor.', '{"hi":{"name":"एटोरवास्टेटिन","dosage_form":"गोली"},"kn":{"name":"ಅಟೋರ್ವಾಸ್ಟಾಟಿನ್","dosage_form":"ಮಾತ್ರೆ"}}'),
('Amlodipine', 'Amlodipine Besylate', 'Amlopres', '5 mg', 'Tablet', 'Cipla', 'Take 1 tablet once daily.', 'May cause ankle swelling or dizziness.', '{"hi":{"name":"एम्लोडिपिन","dosage_form":"गोली"},"kn":{"name":"ಅಮ್ಲೋಡಿಪಿನ್","dosage_form":"ಮಾತ್ರೆ"}}'),
('Pantoprazole', 'Pantoprazole Sodium', 'Pantocid', '40 mg', 'Tablet', 'Sun Pharma', 'Take 1 tablet before breakfast on an empty stomach.', 'Long-term use should be reviewed by your doctor.', '{"hi":{"name":"पैंटोप्राज़ोल","dosage_form":"गोली"},"kn":{"name":"ಪ್ಯಾಂಟೊಪ್ರಜೋಲ್","dosage_form":"ಮಾತ್ರೆ"}}'),
('Ibuprofen', 'Ibuprofen', 'Brufen', '400 mg', 'Tablet', 'Abbott', 'Take 1 tablet after food when needed for pain.', 'Avoid on an empty stomach or with other pain killers.', '{"hi":{"name":"आइबुप्रोफेन","dosage_form":"गोली"},"kn":{"name":"ಐಬುಪ್ರೊಫೆನ್","dosage_form":"ಮಾತ್ರೆ"}}'),
('Vitamin D3', 'Cholecalciferol', 'Calcirol', '60000 IU', 'Sachet', 'Cadila', 'Take one sachet weekly with milk, as advised.', 'Do not take more than prescribed.', '{"hi":{"name":"विटामिन डी3","dosage_form":"सैशे"},"kn":{"name":"ವಿಟಮಿನ್ ಡಿ3","dosage_form":"ಸ್ಯಾಚೆಟ್"}}');