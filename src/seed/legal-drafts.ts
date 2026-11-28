/**
 * First drafts of the five legal pages (Phase 11). Every document stays `pending`: it never renders publicly until
 * CA legal review, native Tamil review and publisher approval. Tamil is assistant-written and unreviewed.
 *
 * Body format (rendered by LegalBody): blank line between blocks; a block starting `## ` is a heading; a block whose
 * lines all start `- ` is a list; anything else is a paragraph.
 *
 * Markers `[[Owner to confirm: ...]]` (and `[[CA to confirm: ...]]`, none left since D-080) mark facts nobody has supplied.
 * Never invent a number or regulatory fact to replace one. Production content checks reject any document that still holds a marker.
 * The three "last updated" dates (privacy, terms, regulatory) share LAST_UPDATED_*: set them to the launch date on launch day.
 * The accessibility statement has its own ACCESSIBILITY_UPDATED_* (28 November 2026, D-084): set it to the launch date on launch day too.
 */
export type LegalKind = 'privacy' | 'terms' | 'grievance' | 'accessibility' | 'regulatory-disclosures'
export type LegalDraft = { title: { en: string; ta: string }; body: { en: string; ta: string } }

const PHONE = '+91 97901 93052'
const EMAIL = 'devikarumariamman.chit@gmail.com'
const COMPANY_EN = 'Sri Devi Karumari Amman Chit Funds Private Limited'
const COMPANY_TA = 'ஸ்ரீ தேவி கருமாரி அம்மன் சிட் ஃபண்ட்ஸ் பிரைவேட் லிமிடெட்'
const CIN = 'U64990TN2025PTC186839'
const BRANCH_EN = 'Shop No. 6, Commercial Building, VGN Temple Town, Sivan Kovil Street, Thiruverkadu, Chennai – 600077'
const BRANCH_TA = 'கடை எண்.6, வணிக வளாகம், VGN டெம்பிள் டவுன், சிவன் கோவில் தெரு, திருவேற்காடு, சென்னை – 600077'
const HOURS_EN = 'Monday to Saturday, 10:00 am to 7:00 pm. Closed on Sunday.'
const HOURS_TA = 'திங்கள் முதல் சனி வரை, காலை 10:00 முதல் மாலை 7:00 வரை. ஞாயிற்றுக்கிழமை விடுமுறை.'

/** Launch-day step (docs/deployment/production-setup.md section 6): change both constants to the launch date, then update the three legal records. */
const LAST_UPDATED_EN = '27 November 2026'
const LAST_UPDATED_TA = '27 நவம்பர் 2026'
const ACCESSIBILITY_UPDATED_EN = '28 November 2026'
const ACCESSIBILITY_UPDATED_TA = '28 நவம்பர் 2026'
const REGISTERED_OFFICE_EN = 'A105, VGN Temple Town, Sivan Koil Street, Thiruverkadu, Poonamallee, Tiruvallur – 600077, Tamil Nadu'
const REGISTERED_OFFICE_TA = 'A105, VGN டெம்பிள் டவுன், சிவன் கோவில் தெரு, திருவேற்காடு, பூந்தமல்லி, திருவள்ளூர் – 600077, தமிழ்நாடு'
const REGISTRAR_EN = 'Sub-Registrar Office, Saidapet, 537 Fanepet, Nandanam, Chennai, Tamil Nadu 600035'
const REGISTRAR_TA = 'துணைப் பதிவாளர் அலுவலகம், சைதாப்பேட்டை, 537 ஃபேன்பேட்டை, நந்தனம், சென்னை, தமிழ்நாடு 600035'

const join = (blocks: string[]) => blocks.join('\n\n')

const privacyEn = join([
  `This notice explains how ${COMPANY_EN} ("we", "us") handles your personal information when you use this website. We are the Data Fiduciary for the information you send us. This notice is written to meet the Digital Personal Data Protection Act, 2023 ("DPDP Act") and the rules made under it.`,
  '## What we collect',
  'We collect personal information only when you send an enquiry through the contact form. We ask for:',
  '- Your name.\n- Your phone or WhatsApp number.\n- How you want us to contact you: a phone call or a WhatsApp request.\n- Your preferred language: English or Tamil.\n- What your enquiry is about.',
  'You may also give us:',
  '- A broad budget.\n- Your locality.\n- A message.',
  'If you start from a plan page, we also note which plan you chose.',
  'We also keep the time you agreed to this notice. To stop spam, we keep a scrambled, one-way code made from your network address. We cannot read your address from this code.',
  'We do not ask for your Aadhaar, PAN, bank details or any payment on this website.',
  '## Why we collect it',
  '- To reply to your enquiry.\n- To contact you in the way you chose.\n- To tell you about the chit groups you asked about.\n- To stop spam and misuse of the form.',
  'We use your information only for these purposes.',
  '## Your consent',
  'We collect your information only if you tick the consent box on the form. You can withdraw your consent at any time by contacting the Grievance Officer below. Anything we did before you withdrew stays valid.',
  '## Where it is kept and who can see it',
  'Your enquiry is stored in encrypted form in a private admin system. Only authorised administrators of the company can read it. We do not send it by email or WhatsApp. We do not sell it. We may share it only when the law requires us to, for example with a court, the Registrar of Chits, or another authority with legal power to ask for it.',
  'Your information is stored on secure servers located in India.',
  '## How long we keep it',
  'We delete your enquiry automatically 6 months after you send it. You can ask us to delete it sooner.',
  '## Your rights',
  'Under the DPDP Act you have the right to:',
  '- Ask for a summary of the personal information we hold about you.\n- Ask us to correct or update it.\n- Ask us to erase it.\n- Withdraw your consent.\n- Have your complaint heard through our grievance process.\n- You may nominate another person to use these rights for you if you die or become unable to act. Contact the Grievance Officer to do this.',
  'To use any of these rights, write to or call the Grievance Officer. We may first need to check that the request is from you. We will reply within 30 days.',
  '## Children',
  'This website is meant for adults. Please do not send us information about a child. If we learn that we have received information about a person under 18 without a parent\'s or guardian\'s consent, we will delete it.',
  '## Cookies and tracking',
  'We do not use advertising or analytics tools on this website. The pages you read do not set any cookies. We use cookies only in the staff sign-in area, to keep our staff signed in. We do not use cookies for advertising or tracking.',
  '## Grievance Officer',
  `Grievance Officer: P Balamurugan.\n- Phone: ${PHONE}\n- Email: ${EMAIL}\n- Office: ${BRANCH_EN}\n- Hours: ${HOURS_EN}`,
  'Please contact our Grievance Officer first. If you are not satisfied with our reply, or we do not reply within 30 days, you may complain to the Data Protection Board of India online through its official website.',
  '## Changes to this notice',
  `We may update this notice. The latest version is always on this page. Last updated: ${LAST_UPDATED_EN}`,
])
const privacyTa = join([
  `இந்த அறிவிப்பு, இந்த இணையதளத்தை நீங்கள் பயன்படுத்தும்போது ${COMPANY_TA} ("நாங்கள்") உங்கள் தனிப்பட்ட தகவலை எவ்வாறு கையாளுகிறது என்பதை விளக்குகிறது. நீங்கள் எங்களுக்கு அனுப்பும் தகவலுக்கு நாங்கள் தரவு நம்பிக்கைப் பொறுப்பாளர். இது டிஜிட்டல் தனிநபர் தரவுப் பாதுகாப்புச் சட்டம், 2023 ("DPDP சட்டம்") மற்றும் அதன் கீழ் உள்ள விதிகளுக்கு ஏற்ப எழுதப்பட்டுள்ளது.`,
  '## நாங்கள் சேகரிப்பது என்ன',
  'தொடர்புப் படிவம் வழியாக நீங்கள் விசாரணை அனுப்பும்போது மட்டுமே தனிப்பட்ட தகவலைச் சேகரிக்கிறோம். நாங்கள் கேட்பவை:',
  '- உங்கள் பெயர்.\n- உங்கள் தொலைபேசி அல்லது வாட்ஸ்அப் எண்.\n- நாங்கள் உங்களை எவ்வாறு தொடர்புகொள்ள வேண்டும்: தொலைபேசி அழைப்பு அல்லது வாட்ஸ்அப் கோரிக்கை.\n- உங்கள் விருப்ப மொழி: ஆங்கிலம் அல்லது தமிழ்.\n- உங்கள் விசாரணை எதைப் பற்றியது.',
  'நீங்கள் விரும்பினால் இவற்றையும் தரலாம்:',
  '- பரந்த பட்ஜெட்.\n- உங்கள் இருப்பிடம்.\n- ஒரு செய்தி.',
  'நீங்கள் ஒரு திட்டப் பக்கத்திலிருந்து தொடங்கினால், நீங்கள் தேர்ந்தெடுத்த திட்டத்தையும் குறித்துக்கொள்கிறோம்.',
  'இந்த அறிவிப்புக்கு நீங்கள் ஒப்புக்கொண்ட நேரத்தையும் வைத்திருக்கிறோம். தேவையற்ற செய்திகளைத் தடுக்க, உங்கள் நெட்வொர்க் முகவரியிலிருந்து உருவாக்கப்பட்ட, திரும்பப் பெற முடியாத ஒரு குறியீட்டை வைத்திருக்கிறோம். இந்தக் குறியீட்டிலிருந்து உங்கள் முகவரியை எங்களால் படிக்க முடியாது.',
  'இந்த இணையதளத்தில் உங்கள் ஆதார், பான், வங்கி விவரங்கள் அல்லது எந்தப் பணமும் கேட்க மாட்டோம்.',
  '## ஏன் சேகரிக்கிறோம்',
  '- உங்கள் விசாரணைக்குப் பதிலளிக்க.\n- நீங்கள் தேர்ந்தெடுத்த முறையில் உங்களைத் தொடர்புகொள்ள.\n- நீங்கள் கேட்ட சீட்டுக் குழுக்களைப் பற்றி தெரிவிக்க.\n- தேவையற்ற செய்திகளையும் படிவத்தின் தவறான பயன்பாட்டையும் தடுக்க.',
  'உங்கள் தகவலை இந்த நோக்கங்களுக்காக மட்டுமே பயன்படுத்துகிறோம்.',
  '## உங்கள் ஒப்புதல்',
  'படிவத்தில் ஒப்புதல் பெட்டியைத் தேர்ந்தெடுத்தால் மட்டுமே உங்கள் தகவலைச் சேகரிக்கிறோம். கீழே உள்ள குறைதீர் அலுவலரைத் தொடர்புகொண்டு எப்போது வேண்டுமானாலும் உங்கள் ஒப்புதலைத் திரும்பப் பெறலாம். நீங்கள் திரும்பப் பெறுவதற்கு முன் நாங்கள் செய்தவை செல்லுபடியாகும்.',
  '## எங்கே வைக்கப்படுகிறது, யார் பார்க்கலாம்',
  'உங்கள் விசாரணை ஒரு தனிப்பட்ட நிர்வாக அமைப்பில் குறியாக்கம் செய்து சேமிக்கப்படுகிறது. நிறுவனத்தின் அங்கீகரிக்கப்பட்ட நிர்வாகிகள் மட்டுமே அதைப் படிக்க முடியும். இது மின்னஞ்சல் அல்லது வாட்ஸ்அப் மூலம் அனுப்பப்படாது. இதை நாங்கள் விற்பதில்லை. சட்டம் கோரும்போது மட்டுமே, எடுத்துக்காட்டாக நீதிமன்றம், சீட்டுப் பதிவாளர் அல்லது கேட்பதற்குச் சட்ட அதிகாரம் உள்ள வேறு அதிகார அமைப்புடன், இதைப் பகிரலாம்.',
  'உங்கள் தகவல் இந்தியாவில் அமைந்துள்ள பாதுகாப்பான சேவையகங்களில் சேமிக்கப்படுகிறது.',
  '## எவ்வளவு காலம் வைத்திருக்கிறோம்',
  'நீங்கள் அனுப்பிய 6 மாதங்களுக்குப் பிறகு உங்கள் விசாரணையை தானாக நீக்குகிறோம். அதற்கு முன்பே நீக்கச் சொல்லலாம்.',
  '## உங்கள் உரிமைகள்',
  'DPDP சட்டத்தின் கீழ் உங்களுக்கு உரிமை உள்ளது:',
  '- உங்களைப் பற்றி நாங்கள் வைத்திருக்கும் தனிப்பட்ட தகவலின் சுருக்கத்தைக் கேட்க.\n- அதைத் திருத்த அல்லது புதுப்பிக்கச் சொல்ல.\n- அதை அழிக்கச் சொல்ல.\n- உங்கள் ஒப்புதலைத் திரும்பப் பெற.\n- எங்கள் குறைதீர் நடைமுறை மூலம் உங்கள் புகாரைக் கேட்கச் செய்ய.\n- நீங்கள் இறந்துவிட்டால் அல்லது செயல்பட முடியாமல் போனால், இந்த உரிமைகளை உங்கள் சார்பில் பயன்படுத்த வேறொருவரை நியமிக்கலாம். இதற்குக் குறைதீர் அலுவலரைத் தொடர்புகொள்ளவும்.',
  'இந்த உரிமைகளைப் பயன்படுத்த, குறைதீர் அலுவலருக்கு எழுதவும் அல்லது அழைக்கவும். கோரிக்கை உங்களிடமிருந்து வந்ததா என்பதை முதலில் சரிபார்க்க வேண்டியிருக்கலாம். 30 நாட்களுக்குள் பதிலளிப்போம்.',
  '## குழந்தைகள்',
  'இந்த இணையதளம் பெரியவர்களுக்கானது. குழந்தையைப் பற்றிய தகவலை எங்களுக்கு அனுப்ப வேண்டாம். பெற்றோர் அல்லது பாதுகாவலரின் ஒப்புதல் இல்லாமல் 18 வயதுக்குட்பட்ட ஒருவரைப் பற்றிய தகவலைப் பெற்றுள்ளோம் என்பதை அறிந்தால், அதை நீக்குவோம்.',
  '## குக்கீகள் மற்றும் கண்காணிப்பு',
  'இந்த இணையதளத்தில் விளம்பரக் கருவிகள் அல்லது பகுப்பாய்வுக் கருவிகளை நாங்கள் பயன்படுத்துவதில்லை. நீங்கள் படிக்கும் பக்கங்கள் எந்தக் குக்கீயையும் அமைப்பதில்லை. எங்கள் ஊழியர்கள் உள்நுழைந்திருக்க உதவுவதற்காக மட்டுமே ஊழியர் உள்நுழைவுப் பகுதியில் குக்கீகளைப் பயன்படுத்துகிறோம். விளம்பரத்துக்காகவோ கண்காணிப்புக்காகவோ குக்கீகளைப் பயன்படுத்துவதில்லை.',
  '## குறைதீர் அலுவலர்',
  `குறைதீர் அலுவலர்: P பாலமுருகன்.\n- தொலைபேசி: ${PHONE}\n- மின்னஞ்சல்: ${EMAIL}\n- அலுவலகம்: ${BRANCH_TA}\n- நேரம்: ${HOURS_TA}`,
  'முதலில் எங்கள் குறைதீர் அலுவலரைத் தொடர்புகொள்ளவும். எங்கள் பதிலில் உங்களுக்குத் திருப்தி இல்லை என்றாலோ, 30 நாட்களுக்குள் நாங்கள் பதிலளிக்கவில்லை என்றாலோ, இந்திய தரவுப் பாதுகாப்பு வாரியத்தின் அதிகாரப்பூர்வ இணையதளம் மூலம் ஆன்லைனில் புகார் அளிக்கலாம்.',
  '## இந்த அறிவிப்பில் மாற்றங்கள்',
  `இந்த அறிவிப்பை நாங்கள் புதுப்பிக்கலாம். சமீபத்திய பதிப்பு எப்போதும் இந்தப் பக்கத்தில் இருக்கும். கடைசியாகப் புதுப்பிக்கப்பட்டது: ${LAST_UPDATED_TA}`,
])

const termsEn = join([
  `These terms apply when you use this website. The website belongs to ${COMPANY_EN}. By using it, you agree to these terms.`,
  '## What this website is',
  'This website gives information about our chit groups and our Thiruverkadu office. It is for information only. It is not an offer or financial advice.',
  '## What you cannot do on this website',
  'You cannot join a chit group, complete KYC, pay money, bid in an auction or sign in on this website. There are no accounts.',
  'Joining a group, KYC and all payments are done only at our office. Joining needs Aadhaar and PAN.',
  '## Plan figures are indicative',
  'Monthly amounts, chit values, durations and other plan details on this website are indicative. They become binding only when you sign the chit agreement for a group. Plans marked as examples are not open groups and are not offers.',
  'Groups are open for joining only after our sanction under the Chit Funds Act, 1982 is granted and the Plans page shows them as open. Please call the office to confirm that seats are still available.',
  '## Auction notices',
  'Auction notices show dates, times and status. They can change. Please confirm any detail with the branch before you plan around it. A notice is not a commitment.',
  '## Using this website properly',
  '- Do not misuse the website or the enquiry form.\n- Do not send false information or spam.\n- Do not try to break or overload the website.',
  '## Links to other websites',
  'The directions link opens Google Maps in a new tab. We do not control other websites.',
  '## Our content',
  `The content, logo and name on this website belong to ${COMPANY_EN}. You may view, print or share pages for personal use, but you may not copy or reuse them for any other purpose without our written permission.`,
  '## Limits on our responsibility',
  'We try to keep this website accurate and current. The website is for general information only. The terms of your chit group are set by the chit agreement you sign, and the agreement prevails if it differs from this website. We are not responsible for any loss caused by errors on the website or by it being unavailable, except where the law does not allow us to limit our responsibility.',
  '## Law and courts',
  'These terms are governed by the laws of India. Courts in Chennai, Tamil Nadu have exclusive jurisdiction over any dispute about them.',
  '## Changes to these terms',
  `We may update these terms. The latest version is always on this page. Last updated: ${LAST_UPDATED_EN}`,
  '## Contact',
  `${COMPANY_EN}.\n- Phone: ${PHONE}\n- Email: ${EMAIL}\n- Office: ${BRANCH_EN}\n- Hours: ${HOURS_EN}`,
])
const termsTa = join([
  `இந்த இணையதளத்தை நீங்கள் பயன்படுத்தும்போது இந்த விதிமுறைகள் பொருந்தும். இந்த இணையதளம் ${COMPANY_TA} நிறுவனத்துக்குச் சொந்தமானது. இதைப் பயன்படுத்துவதன் மூலம் இந்த விதிமுறைகளுக்கு நீங்கள் ஒப்புக்கொள்கிறீர்கள்.`,
  '## இந்த இணையதளம் என்ன',
  'இந்த இணையதளம் எங்கள் சீட்டுக் குழுக்களையும் திருவேற்காடு அலுவலகத்தையும் பற்றிய தகவலைத் தருகிறது. இது தகவலுக்காக மட்டுமே. இது ஒரு சலுகை அல்ல; நிதி ஆலோசனையும் அல்ல.',
  '## இந்த இணையதளத்தில் செய்ய முடியாதவை',
  'இந்த இணையதளத்தில் நீங்கள் சீட்டுக் குழுவில் சேர முடியாது, KYC முடிக்க முடியாது, பணம் செலுத்த முடியாது, ஏலத்தில் ஏலம் கேட்க முடியாது, உள்நுழைய முடியாது. கணக்குகள் இல்லை.',
  'குழுவில் சேர்தல், KYC மற்றும் அனைத்துப் பணம் செலுத்துதலும் எங்கள் அலுவலகத்தில் மட்டுமே நடைபெறும். சேர்வதற்கு ஆதார் மற்றும் பான் தேவை.',
  '## திட்ட எண்கள் குறிப்பிற்கானவை',
  'இந்த இணையதளத்தில் உள்ள மாதாந்திரத் தொகைகள், சீட்டு மதிப்புகள், காலங்கள் மற்றும் பிற திட்ட விவரங்கள் குறிப்பிற்கானவை. ஒரு குழுவுக்கான சீட்டு ஒப்பந்தத்தில் நீங்கள் கையொப்பமிட்ட பிறகுதான் அவை கட்டுப்படுத்தும். உதாரணம் எனக் குறிக்கப்பட்ட திட்டங்கள் திறந்த குழுக்கள் அல்ல; சலுகைகளும் அல்ல.',
  'சீட்டு நிதிச் சட்டம், 1982-ன் கீழ் எங்களுக்கு அனுமதி வழங்கப்பட்டு, திட்டங்கள் பக்கத்தில் திறந்தவை எனக் காட்டப்பட்ட பிறகே குழுக்களில் சேரலாம். இடங்கள் இன்னும் உள்ளனவா என்பதை அலுவலகத்தை அழைத்து உறுதிப்படுத்தவும்.',
  '## ஏல அறிவிப்புகள்',
  'ஏல அறிவிப்புகள் தேதிகள், நேரங்கள் மற்றும் நிலையைக் காட்டுகின்றன. அவை மாறலாம். திட்டமிடுவதற்கு முன் எந்த விவரத்தையும் கிளையுடன் உறுதிப்படுத்தவும். ஓர் அறிவிப்பு உறுதிமொழி அல்ல.',
  '## இணையதளத்தைச் சரியாகப் பயன்படுத்துதல்',
  '- இணையதளத்தையோ விசாரணைப் படிவத்தையோ தவறாகப் பயன்படுத்த வேண்டாம்.\n- பொய்யான தகவல் அல்லது தேவையற்ற செய்திகளை அனுப்ப வேண்டாம்.\n- இணையதளத்தை உடைக்க அல்லது அதிக சுமையேற்ற முயல வேண்டாம்.',
  '## பிற இணையதளங்களுக்கான இணைப்புகள்',
  'வழிகாட்டுதல் இணைப்பு Google Maps-ஐ புதிய தாவலில் திறக்கும். பிற இணையதளங்களை நாங்கள் கட்டுப்படுத்துவதில்லை.',
  '## எங்கள் உள்ளடக்கம்',
  `இந்த இணையதளத்தில் உள்ள உள்ளடக்கம், சின்னம் மற்றும் பெயர் ${COMPANY_TA} நிறுவனத்துக்குச் சொந்தமானவை. தனிப்பட்ட பயன்பாட்டுக்காக பக்கங்களைப் பார்க்கலாம், அச்சிடலாம் அல்லது பகிரலாம்; ஆனால் எங்கள் எழுத்துப்பூர்வ அனுமதி இல்லாமல் வேறு எந்த நோக்கத்துக்காகவும் அவற்றை நகலெடுக்கவோ மீண்டும் பயன்படுத்தவோ கூடாது.`,
  '## எங்கள் பொறுப்பின் வரம்புகள்',
  'இந்த இணையதளத்தைத் துல்லியமாகவும் புதியதாகவும் வைத்திருக்க முயல்கிறோம். இந்த இணையதளம் பொதுவான தகவலுக்காக மட்டுமே. உங்கள் சீட்டுக் குழுவின் விதிமுறைகளை நீங்கள் கையொப்பமிடும் சீட்டு ஒப்பந்தம் நிர்ணயிக்கிறது; இந்த இணையதளத்தில் உள்ளவை அதிலிருந்து வேறுபட்டால் ஒப்பந்தமே மேலோங்கும். இணையதளத்தில் உள்ள பிழைகளால் அல்லது அது கிடைக்காததால் ஏற்படும் எந்த இழப்புக்கும் நாங்கள் பொறுப்பல்ல; எங்கள் பொறுப்பைக் கட்டுப்படுத்த சட்டம் அனுமதிக்காத இடங்களைத் தவிர.',
  '## சட்டமும் நீதிமன்றங்களும்',
  'இந்த விதிமுறைகள் இந்தியச் சட்டங்களால் ஆளப்படுகின்றன. இவை தொடர்பான எந்தத் தகராறுக்கும் தமிழ்நாடு, சென்னையில் உள்ள நீதிமன்றங்களுக்கே பிரத்யேக அதிகார வரம்பு உண்டு.',
  '## இந்த விதிமுறைகளில் மாற்றங்கள்',
  `இந்த விதிமுறைகளை நாங்கள் புதுப்பிக்கலாம். சமீபத்திய பதிப்பு எப்போதும் இந்தப் பக்கத்தில் இருக்கும். கடைசியாகப் புதுப்பிக்கப்பட்டது: ${LAST_UPDATED_TA}`,
  '## தொடர்பு',
  `${COMPANY_TA}.\n- தொலைபேசி: ${PHONE}\n- மின்னஞ்சல்: ${EMAIL}\n- அலுவலகம்: ${BRANCH_TA}\n- நேரம்: ${HOURS_TA}`,
])

const regulatoryEn = join([
  'This page gives our company details and explains how chit funds are regulated.',
  '## Company',
  `- Name: ${COMPANY_EN}\n- Corporate Identity Number (CIN): ${CIN}\n- Incorporated on 8 December 2025 under the Companies Act, 2013.`,
  '## Registered office',
  REGISTERED_OFFICE_EN + '.',
  '## Office where you can visit us',
  `${BRANCH_EN}.\n- Phone: ${PHONE}\n- Email: ${EMAIL}\n- Hours: ${HOURS_EN}`,
  '## Law that governs chit funds',
  'Chit funds are governed by the Chit Funds Act, 1982 and the Tamil Nadu Chit Funds Rules, 1984 made under it.',
  '## Foreman commission',
  'The foreman commission is 5% of the chit value.',
  '## What our certificate of incorporation is',
  'The certificate of incorporation confirms that the company was formed. It is not a chit-fund licence. It is not a permission to run a chit fund or to collect money from the public.',
  '## Chit fund registration and sanction',
  `- Our application for sanction under the Chit Funds Act, 1982 is pending.\n- Sanction for individual chit groups will be listed here once granted.\n- Registrar of Chits: ${REGISTRAR_EN}`,
  'We do not state any registration or sanction that has not been confirmed.',
  '## Written chit agreement',
  'Each group runs under a written chit agreement. You sign it when you join. Please read it before you sign.',
  '## Complaints',
  `To raise a complaint with us, see our Grievance information page or call ${PHONE}. If a complaint about a chit group is not resolved, you may approach the Registrar of Chits at the office listed above.`,
  '## Last updated',
  'Date of last review: ' + LAST_UPDATED_EN,
])
const regulatoryTa = join([
  'இந்தப் பக்கம் எங்கள் நிறுவன விவரங்களைத் தருகிறது; சீட்டு நிதிகள் எவ்வாறு ஒழுங்குபடுத்தப்படுகின்றன என்பதையும் விளக்குகிறது.',
  '## நிறுவனம்',
  `- பெயர்: ${COMPANY_TA}\n- கார்ப்பரேட் அடையாள எண் (CIN): ${CIN}\n- நிறுவனங்கள் சட்டம், 2013-ன் கீழ் 8 டிசம்பர் 2025 அன்று பதிவு செய்யப்பட்டது.`,
  '## பதிவு செய்யப்பட்ட அலுவலகம்',
  REGISTERED_OFFICE_TA + '.',
  '## நீங்கள் எங்களைச் சந்திக்கக்கூடிய அலுவலகம்',
  `${BRANCH_TA}.\n- தொலைபேசி: ${PHONE}\n- மின்னஞ்சல்: ${EMAIL}\n- நேரம்: ${HOURS_TA}`,
  '## சீட்டு நிதிகளை ஆளும் சட்டம்',
  'சீட்டு நிதிகள் சீட்டு நிதிச் சட்டம், 1982 மற்றும் அதன் கீழ் உருவாக்கப்பட்ட தமிழ்நாடு சீட்டு நிதி விதிகள், 1984 ஆகியவற்றால் ஆளப்படுகின்றன.',
  '## நடத்துநர் கமிஷன்',
  'நடத்துநர் கமிஷன் சீட்டு மதிப்பில் 5%.',
  '## எங்கள் நிறுவனச் சான்றிதழ் என்ன',
  'நிறுவனச் சான்றிதழ் நிறுவனம் உருவாக்கப்பட்டதை உறுதிப்படுத்துகிறது. இது சீட்டு நிதி உரிமம் அல்ல. சீட்டு நிதி நடத்தவோ பொதுமக்களிடம் பணம் வசூலிக்கவோ அனுமதியும் அல்ல.',
  '## சீட்டு நிதிப் பதிவு மற்றும் அனுமதி',
  `- சீட்டு நிதிச் சட்டம், 1982-ன் கீழ் அனுமதிக்கான எங்கள் விண்ணப்பம் நிலுவையில் உள்ளது.\n- தனிப்பட்ட சீட்டுக் குழுக்களுக்கான அனுமதி வழங்கப்பட்டதும் அது இங்கே பட்டியலிடப்படும்.\n- சீட்டுப் பதிவாளர்: ${REGISTRAR_TA}`,
  'உறுதிப்படுத்தப்படாத எந்தப் பதிவையும் அனுமதியையும் நாங்கள் குறிப்பிடுவதில்லை.',
  '## எழுத்துப்பூர்வ சீட்டு ஒப்பந்தம்',
  'ஒவ்வொரு குழுவும் எழுத்துப்பூர்வ சீட்டு ஒப்பந்தத்தின் கீழ் இயங்குகிறது. நீங்கள் சேரும்போது அதில் கையொப்பமிடுவீர்கள். கையொப்பமிடுவதற்கு முன் அதைப் படிக்கவும்.',
  '## புகார்கள்',
  `எங்களிடம் புகார் அளிக்க, எங்கள் குறைதீர் தகவல் பக்கத்தைப் பார்க்கவும் அல்லது ${PHONE} எண்ணை அழைக்கவும். சீட்டுக் குழு தொடர்பான புகார் தீர்க்கப்படாவிட்டால், மேலே பட்டியலிடப்பட்டுள்ள அலுவலகத்தில் சீட்டுப் பதிவாளரை அணுகலாம்.`,
  '## கடைசியாகப் புதுப்பிக்கப்பட்டது',
  'கடைசி மதிப்பாய்வு தேதி: ' + LAST_UPDATED_TA,
])

const accessibilityEn = join([
  `${COMPANY_EN} wants everyone to be able to use this website. This statement explains what we aim for, what we have done and where the site still falls short.`,
  '## Our aim',
  'We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.1, level AA.',
  '## What we have done',
  '- You can use the whole site with a keyboard.\n- A "Skip to main content" link is at the top of every page.\n- Links, buttons and form fields show a clear outline when selected.\n- Buttons and links are large enough to tap on a phone.\n- Every page says whether it is in English or Tamil, so screen readers use the right voice.\n- Form fields have labels, and errors are described in words.\n- Animations are switched off if your device asks for less motion.',
  '## Known limits',
  '- Some short labels, such as \'KYC\' and \'Google Maps\', stay in English.\n- The directions link opens Google Maps, which we do not control.\n- The site has not yet been checked by an independent accessibility auditor. We test it ourselves with automated tools.',
  '## Need help?',
  `If you find a problem or need information in another way, please tell us. We can give you the information by phone or in person.\n- Phone: ${PHONE}\n- Email: ${EMAIL}\n- Office: ${BRANCH_EN}\n- Hours: ${HOURS_EN}`,
  'We will try to reply within 7 working days.',
  '## Last updated',
  'Last updated: ' + ACCESSIBILITY_UPDATED_EN,
])
const accessibilityTa = join([
  `இந்த இணையதளத்தை அனைவரும் பயன்படுத்த வேண்டும் என்று ${COMPANY_TA} விரும்புகிறது. நாங்கள் எதை இலக்காகக் கொண்டுள்ளோம், என்ன செய்துள்ளோம், இணையதளம் இன்னும் எங்கு குறைகிறது என்பதை இந்த அறிக்கை விளக்குகிறது.`,
  '## எங்கள் இலக்கு',
  'இணையதள உள்ளடக்க அணுகல்தன்மை வழிகாட்டுதல்கள் (WCAG) 2.1, நிலை AA-ஐ அடைவது எங்கள் இலக்கு.',
  '## நாங்கள் செய்தவை',
  '- முழு இணையதளத்தையும் விசைப்பலகை மூலம் பயன்படுத்தலாம்.\n- ஒவ்வொரு பக்கத்தின் மேலேயும் "முக்கிய உள்ளடக்கத்திற்குச் செல்லவும்" இணைப்பு உள்ளது.\n- இணைப்புகள், பொத்தான்கள் மற்றும் படிவப் புலங்கள் தேர்ந்தெடுக்கப்படும்போது தெளிவான வெளிக்கோடு காட்டும்.\n- பொத்தான்களும் இணைப்புகளும் தொலைபேசியில் தொடுவதற்குப் போதுமான அளவில் உள்ளன.\n- ஒவ்வொரு பக்கமும் ஆங்கிலமா தமிழா என்று குறிக்கிறது; இதனால் திரை வாசிப்பான்கள் சரியான குரலைப் பயன்படுத்தும்.\n- படிவப் புலங்களுக்கு லேபிள்கள் உள்ளன; பிழைகள் சொற்களில் விளக்கப்படுகின்றன.\n- உங்கள் சாதனம் குறைந்த இயக்கத்தைக் கேட்டால் அனிமேஷன்கள் அணைக்கப்படும்.',
  '## அறியப்பட்ட வரம்புகள்',
  '- சில சிறு லேபிள்கள், எடுத்துக்காட்டாக \'KYC\', \'Google Maps\', ஆங்கிலத்திலேயே இருக்கும்.\n- வழிகாட்டுதல் இணைப்பு Google Maps-ஐத் திறக்கும்; அதை நாங்கள் கட்டுப்படுத்துவதில்லை.\n- இந்த இணையதளத்தை சுயாதீன அணுகல்தன்மை தணிக்கையாளர் இன்னும் சரிபார்க்கவில்லை. தானியங்கிக் கருவிகள் மூலம் நாங்களே சோதிக்கிறோம்.',
  '## உதவி வேண்டுமா?',
  `ஒரு சிக்கலைக் கண்டால் அல்லது தகவலை வேறு வழியில் பெற வேண்டுமானால், எங்களிடம் சொல்லுங்கள். தகவலை தொலைபேசியிலோ நேரிலோ தர முடியும்.\n- தொலைபேசி: ${PHONE}\n- மின்னஞ்சல்: ${EMAIL}\n- அலுவலகம்: ${BRANCH_TA}\n- நேரம்: ${HOURS_TA}`,
  '7 வேலை நாட்களுக்குள் பதிலளிக்க முயல்வோம்.',
  '## கடைசியாகப் புதுப்பிக்கப்பட்டது',
  'கடைசியாகப் புதுப்பிக்கப்பட்டது: ' + ACCESSIBILITY_UPDATED_TA,
])

const grievanceEn = join([
  'If you have a concern or complaint, please contact our Grievance Officer.',
  '## Grievance Officer',
  `Grievance Officer: P Balamurugan.\n- Phone: ${PHONE}\n- Email: ${EMAIL}\n- Office: ${BRANCH_EN}\n- Hours: ${HOURS_EN}`,
  '## What to tell us',
  '- Your name and how to reach you.\n- What happened and when.\n- The chit group, if it is about a group.',
  '## What happens next',
  'We acknowledge every complaint within 2 working days and aim to resolve it within 30 days. If you are not satisfied, you may approach the Registrar of Chits (see Regulatory disclosures), or, for personal-data concerns, the Data Protection Board of India.',
])
const grievanceTa = join([
  'உங்களுக்கு ஒரு கவலை அல்லது புகார் இருந்தால், எங்கள் குறைதீர் அலுவலரைத் தொடர்புகொள்ளுங்கள்.',
  '## குறைதீர் அலுவலர்',
  `குறைதீர் அலுவலர்: P பாலமுருகன்.\n- தொலைபேசி: ${PHONE}\n- மின்னஞ்சல்: ${EMAIL}\n- அலுவலகம்: ${BRANCH_TA}\n- நேரம்: ${HOURS_TA}`,
  '## எங்களிடம் சொல்ல வேண்டியவை',
  '- உங்கள் பெயர் மற்றும் உங்களைத் தொடர்புகொள்ளும் வழி.\n- என்ன நடந்தது, எப்போது.\n- குழுவைப் பற்றியது என்றால், அந்தச் சீட்டுக் குழு.',
  '## அடுத்து என்ன நடக்கும்',
  'ஒவ்வொரு புகாரையும் 2 வேலை நாட்களுக்குள் ஒப்புகை செய்கிறோம்; 30 நாட்களுக்குள் தீர்க்க முயல்கிறோம். உங்களுக்குத் திருப்தி இல்லை என்றால், சீட்டுப் பதிவாளரை (ஒழுங்குமுறை வெளிப்படுத்தல்கள் பக்கத்தைப் பார்க்கவும்) அணுகலாம்; தனிப்பட்ட தரவு தொடர்பான கவலைகளுக்கு இந்திய தரவுப் பாதுகாப்பு வாரியத்தை அணுகலாம்.',
])

export const legalDrafts: Record<LegalKind, LegalDraft> = {
  privacy: { title: { en: 'Privacy notice', ta: 'தனியுரிமை அறிவிப்பு' }, body: { en: privacyEn, ta: privacyTa } },
  terms: { title: { en: 'Terms of use', ta: 'பயன்பாட்டு விதிமுறைகள்' }, body: { en: termsEn, ta: termsTa } },
  grievance: { title: { en: 'Grievance information', ta: 'குறைதீர் தகவல்' }, body: { en: grievanceEn, ta: grievanceTa } },
  accessibility: { title: { en: 'Accessibility statement', ta: 'அணுகல்தன்மை அறிக்கை' }, body: { en: accessibilityEn, ta: accessibilityTa } },
  'regulatory-disclosures': { title: { en: 'Regulatory disclosures', ta: 'ஒழுங்குமுறை வெளிப்படுத்தல்கள்' }, body: { en: regulatoryEn, ta: regulatoryTa } },
}
