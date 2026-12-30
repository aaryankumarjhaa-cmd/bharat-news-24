BHARAT NEWS 24 — सेटअप गाइड (फ्री शुरुआत)
============================================

इस ZIP में:
- index.html      = पब्लिक न्यूज़ वेबसाइट
- admin.html      = एडमिन लॉगिन और न्यूज़ मैनेजमेंट
- style.css       = लाल-सफेद डिजाइन
- app.js          = वेबसाइट का लॉजिक
- schema.sql      = Supabase डेटाबेस और सुरक्षा नियम

जरूरी बात:
यह एक शुरुआती वेबसाइट प्रोजेक्ट है। न्यूज़ को इंटरनेट पर सभी लोगों तक पहुँचाने और
एडमिन पैनल से सेव करने के लिए Supabase सेटअप और वेबसाइट होस्टिंग जरूरी है।
केवल फाइल खोलने से ऑनलाइन डेटाबेस काम नहीं करेगा।

A) Supabase डेटाबेस (फ्री टियर से शुरुआत)
1. https://supabase.com/ खोलें और अकाउंट बनाएँ।
2. New project बनाएँ। प्रोजेक्ट पासवर्ड सुरक्षित रखें।
3. Project Settings > API में जाएँ।
4. Project URL और anon/public key कॉपी करें।
5. Authentication > Users में अपना एडमिन यूज़र बनाएँ (ईमेल और पासवर्ड)।
   अगर email confirmation चालू है तो ईमेल verify करें।
6. उस यूज़र का UUID कॉपी करें।
7. SQL Editor खोलें। schema.sql की सामग्री कॉपी करें।
8. schema.sql में हर जगह YOUR_ADMIN_USER_UUID को अपने UUID से बदलें।
9. SQL चलाएँ।

B) वेबसाइट को Supabase से जोड़ना
1. app.js खोलें।
2. ऊपर ये दो लाइनें खोजें:
   const SUPABASE_URL = "PASTE_SUPABASE_PROJECT_URL";
   const SUPABASE_ANON_KEY = "PASTE_SUPABASE_ANON_KEY";
3. अपनी Project URL और anon/public key डालें। Service role key कभी भी वेबसाइट में न डालें।
4. फाइल सेव करें।

C) फ्री होस्टिंग
1. https://github.com/ पर अकाउंट बनाएँ।
2. नया Public repository बनाएँ, उदाहरण: bharat-news-24
3. इस ZIP की फाइलें repository के root में upload करें।
4. Repository Settings > Pages खोलें।
5. Deploy from a branch चुनें, branch main और folder /(root) चुनें, Save करें।
6. GitHub द्वारा दिया गया वेबसाइट URL खुलने पर जाँचें।
   GitHub Pages static hosting है; Supabase डेटाबेस अलग से खबरें सेव करता है।

D) इस्तेमाल
- पब्लिक वेबसाइट: आपके GitHub Pages URL पर
- एडमिन पैनल: उसी URL के आखिर में /admin.html
- एडमिन ईमेल/पासवर्ड से लॉगिन करें।
- हेडलाइन, कैटेगरी, फोटो URL, खबर का टेक्स्ट भरें और सेव करें।
- Published चेक रहने पर खबर वेबसाइट पर दिखेगी। Draft रहने पर सार्वजनिक नहीं होगी।
- खबर Edit/Delete भी कर सकते हैं।

महत्वपूर्ण सुरक्षा:
- Supabase की केवल anon/public key app.js में डालें। service_role key कभी नहीं।
- एडमिन पासवर्ड किसी के साथ साझा न करें।
- RLS policies को बंद न करें।
- अपनी वेबसाइट पर असली खबर प्रकाशित करने से पहले स्रोतों से पुष्टि करें।
- किसी दूसरे प्रकाशक की खबर/फोटो बिना अधिकार कॉपी न करें।
- Contact email, About, Privacy Policy और Disclaimer पेज बाद में जोड़ें।
- मुफ्त सेवाओं की सीमाएँ और शर्तें बदल सकती हैं; Supabase/GitHub के मौजूदा free plan नियम देखें।

समस्या आए तो:
- URL/key सही हैं या नहीं जाँचें।
- SQL में UUID सही डाला है या नहीं जाँचें।
- Admin user Supabase Authentication में मौजूद और verified है या نہیں जाँचें।
- GitHub Pages deployment complete होने तक انتظار करें।
