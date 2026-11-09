import type { FaqItem } from "./types";

/**
 * Ten questions, written from what the client actually told us. Where we do
 * not have the answer the item is marked `needsClient` and says so on the page
 * rather than guessing.
 */

export const faqs: FaqItem[] = [
  {
    id: "genuine-vs-local",
    question: {
      en: "What is the difference between genuine Japanese parts and local ones?",
      ur: "اصل جاپانی پارٹس اور لوکل پارٹس میں کیا فرق ہے؟",
    },
    answer: {
      en: "Everything we sell came off a Japanese car. It is the part the manufacturer fitted, used but never repaired or rebuilt. Local and aftermarket copies are new but made to a lower spec, and on suspension and engine electricals that difference shows up quickly.",
      ur: "ہم جو کچھ بیچتے ہیں وہ جاپانی گاڑی سے نکلا ہوا ہے — وہی پارٹ جو کمپنی نے خود لگایا تھا، استعمال شدہ مگر نہ مرمت شدہ نہ ری بلٹ۔ لوکل پارٹس نئے ہوتے ہیں مگر کوالٹی کم ہوتی ہے، اور سسپنشن اور انجن الیکٹریکل میں یہ فرق جلد سامنے آ جاتا ہے۔",
    },
  },
  {
    id: "warranty",
    question: {
      en: "What warranty do I get?",
      ur: "مجھے کیا وارنٹی ملے گی؟",
    },
    answer: {
      en: "Three things: a Non-Repair Guarantee that the part was never opened or repaired before sale, a 7-day road test warranty so you can run it on your own car, and a 1-day check warranty on electrical parts.",
      ur: "تین چیزیں: بغیر مرمت کی گارنٹی کہ پارٹ فروخت سے پہلے نہ کھولا گیا نہ مرمت ہوا، 7 دن روڈ ٹیسٹ وارنٹی تاکہ آپ اپنی گاڑی پر چلا کر دیکھ سکیں، اور الیکٹریکل پارٹس پر 1 دن کی چیک وارنٹی۔",
    },
  },
  {
    id: "cod",
    question: {
      en: "Can I pay cash on delivery?",
      ur: "کیا میں کیش آن ڈیلیوری کر سکتا ہوں؟",
    },
    answer: {
      en: "Inside Lahore, yes — we deliver to your door and you pay the rider. Outside Lahore the part goes by cargo, so the arrangement is different; ask us on WhatsApp.",
      ur: "لاہور کے اندر جی ہاں — ہم آپ کے گھر ڈیلیور کرتے ہیں اور آپ رائیڈر کو ادائیگی کرتے ہیں۔ لاہور سے باہر پارٹ کارگو سے جاتا ہے، اس کا طریقہ مختلف ہے؛ واٹس ایپ پر پوچھ لیں۔",
    },
  },
  {
    id: "other-cities",
    question: {
      en: "Do you send parts to other cities?",
      ur: "کیا آپ دوسرے شہروں میں پارٹس بھیجتے ہیں؟",
    },
    answer: {
      en: "Yes, by cargo. Doorstep delivery and cash on delivery are Lahore only — everywhere else goes through a cargo service.",
      ur: "جی ہاں، کارگو کے ذریعے۔ گھر پر ڈیلیوری اور کیش آن ڈیلیوری صرف لاہور میں ہے — باقی ہر جگہ کارگو سروس سے جاتا ہے۔",
    },
  },
  {
    id: "swap-time",
    question: {
      en: "How long does an engine swap take?",
      ur: "انجن سویپ میں کتنا وقت لگتا ہے؟",
    },
    answer: {
      en: "Book your slot one day before you bring the car and fix the package at the same time. We will give you the timing for your specific car when we quote it — it depends on the engine and on what we find once the work starts.",
      ur: "گاڑی لانے سے ایک دن پہلے وقت لیں اور پیکیج بھی اسی وقت طے کر لیں۔ آپ کی گاڑی کا وقت ہم قیمت بتاتے وقت بتا دیں گے — یہ انجن پر اور کام شروع ہونے پر سامنے آنے والی صورتحال پر منحصر ہے۔",
    },
  },
  {
    id: "appointment",
    question: {
      en: "Can I just turn up at the shop?",
      ur: "کیا میں سیدھا دکان پر آ سکتا ہوں؟",
    },
    answer: {
      en: "Please message first. Shop visits are by appointment so someone is free to pull the part and show it to you properly. Calls are taken 11 AM to 8 PM and WhatsApp is answered around the clock.",
      ur: "پہلے میسج کر لیں۔ دکان پر آنے کے لیے وقت لینا ضروری ہے تاکہ کوئی بندہ فارغ ہو کر پارٹ نکال کر آپ کو دکھا سکے۔ کال کے اوقات گیارہ بجے دن سے آٹھ بجے رات، واٹس ایپ چوبیس گھنٹے۔",
    },
  },
  {
    id: "see-before-buying",
    question: {
      en: "Can I see the part before I pay?",
      ur: "کیا ادائیگی سے پہلے پارٹ دیکھ سکتا ہوں؟",
    },
    answer: {
      en: "Yes. Send us your car's make, model and year on WhatsApp and we will send photos and a video of the actual part in our stock before anything is agreed.",
      ur: "جی ہاں۔ واٹس ایپ پر اپنی گاڑی کی کمپنی، ماڈل اور سال بھیجیں، ہم کسی بات سے پہلے اسٹاک میں موجود اصل پارٹ کی تصویریں اور ویڈیو بھیج دیں گے۔",
    },
  },
  {
    id: "fitting",
    question: {
      en: "Do you fit the parts you sell?",
      ur: "کیا آپ پارٹس خود فٹ بھی کرتے ہیں؟",
    },
    answer: {
      en: "We have our own mechanic and electrician at the shop. For an engine swap you can either bring the car to our workshop, or we send a mechanic to your own workshop anywhere in Lahore with the fare fixed in advance.",
      ur: "دکان پر ہمارا اپنا مکینک اور الیکٹریشن موجود ہے۔ انجن سویپ کے لیے آپ گاڑی ہماری ورکشاپ لا سکتے ہیں، یا ہم لاہور میں کہیں بھی آپ کی ورکشاپ پر مکینک بھیج دیتے ہیں، کرایہ پہلے طے کر کے۔",
    },
  },
  {
    id: "payment-methods",
    question: {
      en: "Which payment methods do you accept?",
      ur: "آپ ادائیگی کے کون سے طریقے قبول کرتے ہیں؟",
    },
    answer: {
      en: "Cash on delivery inside Lahore is confirmed. The full list of accepted methods is still to be confirmed with the shop — ask on WhatsApp and we will tell you exactly what works.",
      ur: "لاہور کے اندر کیش آن ڈیلیوری دستیاب ہے۔ باقی طریقوں کی مکمل فہرست دکان سے تصدیق ہونا باقی ہے — واٹس ایپ پر پوچھ لیں، ہم بتا دیں گے۔",
    },
    needsClient: true,
  },
  {
    id: "returns",
    question: {
      en: "What if the part does not fit or does not work?",
      ur: "اگر پارٹ فٹ نہ ہو یا کام نہ کرے تو؟",
    },
    answer: {
      en: "The road test and check warranties are there for exactly this. The detailed return and exchange policy is still to be confirmed with the shop — message us and we will deal with it directly.",
      ur: "روڈ ٹیسٹ اور چیک وارنٹی اسی لیے ہیں۔ واپسی اور تبدیلی کی تفصیلی پالیسی دکان سے تصدیق ہونا باقی ہے — ہمیں میسج کریں، ہم براہ راست حل کر دیں گے۔",
    },
    needsClient: true,
  },
];
