import figureImage from '../assets/figure.jpg';
import biometricImage from '../assets/biometric.jpg';

export const dummyCategories = [
  { id: 'all', label: 'همه' },
  { id: 'ChatGPT', label: 'ChatGPT' },
  { id: 'Midjourney', label: 'Midjourney' },
  { id: 'Claude', label: 'Claude' },
  { id: 'DALL-E', label: 'DALL-E' },
];

export const dummyPrompts = [
  {
    id: '1',
    title: 'پرامپت تبدیل عکس شخصی به اکشن فیگور و عروسک ۳ بعدی',
    description: 'تبدیل دقیق چهره، استایل و لباس افراد در عکس به اکشن فیگور لاکچری و مینیاتوری ۳ بعدی روی پایه آکریلیک.',
    category: 'Midjourney',
    model: 'Midjourney',
    type: 'image',
    price: 0,
    isFree: true,
    rating: 4.9,
    salesCount: 142,
    sellerName: 'آریا دیزاین',
    sampleOutput: figureImage,
    tags: ['اکشن فیگور', 'Midjourney', 'تبدیل عکس', '3D', 'فیگور'],
    outputPreview: {
      type: 'image',
      content: figureImage,
    },
    content: `Using the uploaded photograph as the sole visual reference, create an atmospheric professional product photograph featuring an exclusive miniature collectible figurine based on the person or people in the reference image.
IMPORTANT — IDENTITY & REFERENCE: Accurately preserve the individual facial identity and recognizable features of every person in the uploaded photo. Keep the original face shape, facial proportions, eyes, eyebrows, nose, lips, cheeks, chin, jawline, skin tone, hairstyle, hair color, age, and overall appearance faithful to the reference.
For a single woman, single man, or couple, apply the same transformation to each person individually. If the reference contains two people, preserve both identities separately and maintain their original relationship, pose, positioning, height difference, and interaction
Transform the person or people into adorable high-end collectible 3D art dolls, inspired by luxury designer toys and premium animatedfilm aesthetics.The dolls should have a charming stylized appearance with:
an oversized head,approximately 60–70% of the character’s total height
a small, delicate, slender body
elongated thin legs
large expressive eyes with realistic glossy catchlights
a small refined nose
a gentle, charming smile that remains consistent with the original expression
slightly enlarged soft cheeks with subtle cute dimples
whimsical storybook-inspired proportions
CLOTHING — STRICTLY FOLLOW THE REFERENCE: Do not redesign, replace, simplify, or invent the clothing.
Reproduce the exact outfit shown in the uploaded reference photo, including its style, colors, fabric appearance, patterns, neckline, sleeves or straps, length, shoes, accessories, jewelry, bags, and every other visible clothing detail
The miniature doll must be wearing the same clothing as the original person, recreated in miniature with extremely detailed premium craftsmanship.If there are two people, accurately reproduce the clothing of both individuals from the reference photo.
Preserve the original hairstyle and recreate it as a miniature collectible doll hairstyle, including its exact overall shape, length, curls, parting, volume, hair color, and visible accessories. Do not add bows, dresses, shoes, jewelry, or accessories that are not present in the reference
Place the miniature figurine on an elegant transparent round acrylic display stand, gently held by a realistic human hand visible in the frame.
The figurine must look like a rare, handcrafted, limited-edition designer collectible, not a cheap mass-produced plastic toy.
Use a narrow depth of field,warm soft lighting,a cozy minimalist gallery or elegant indoor environment,cinematic background blur, realistic macro photography,natural hand proportions and scale, and subtle reflections on the transparent acrylic base.
The image should visually communicate the tiny scale of the collectible figure, while maintaining realistic photographic depth and believable materials.
Create the final image as a professional luxury advertising photograph of an exclusive collectible art toy — realistic, charming, sophisticated, emotionally warm,and highly detailed
Premium materials, refinedcraftsmanship, realistic miniature clothing,subtle surface imperfections,delicate shadows,realistic reflections,cinematic warmth,macro photography, photorealistic rendering
Aspect ratio: 9:16 vertical.
Negative Prompt:blurred facial details,loss of facial identity,altered facial proportions, different person, generic face, distorted face,exaggerated smile, incorrect anatomy, deformed body,malformed hands,extra fingers, missing fingers, fused fingers, unnatural human hand,deformed wrist, incorrect hand anatomy, incorrect body proportions,distorted clothing,redesigned clothing, different outfit, invented accessories, missing clothing details, blurry details, low resolution, overexposure, harsh unnatural lighting, extreme shadows, plastic looking cheap toy, glossy cheap plastic, artificial CGI appearance, low-detail textures, text, captions,logos,watermark, signature`
  },
  {
    id: '2',
    title: 'پرامپت ساخت عکس پرسنلی رسمی ۳x۴ با حفظ هویت کامل چهره',
    description: 'اصلاح زاویه نگاه، تنظیم پوشش رسمی (کت و شلوار یا مقنعه) و ایجاد نورپردازی استودیویی پرسنلی با پس‌زمینه سفید.',
    category: 'Midjourney',
    model: 'Midjourney',
    type: 'image',
    price: 0,
    isFree: true,
    rating: 4.8,
    salesCount: 89,
    sellerName: 'سئو پرو',
    sampleOutput: biometricImage,
    tags: ['عکس پرسنلی', 'پاسپورت', 'Midjourney', 'عکس ۳x۴', 'استودیو'],
    outputPreview: {
      type: 'image',
      content: biometricImage,
    },
    content: `Generate a professional biometric 3×4 identification portrait from the uploaded reference image. Keep the person’s identity and distinctive facial features fully recognizable while correcting the pose into a centered, level, straight-on head-and-shoulders view. The face should appear naturally balanced, both eyes aligned, and the subject must look directly into the camera.

Official styling:
- Male subject: plain dark formal suit jacket with a clean white collared shirt.
- Female subject: simple black maghnaeh or official hijab that fully covers the hair and neck.

Expression and visibility:
Use a neutral expression with the mouth closed, no smile, and both eyes fully open and unobstructed.

Studio setup:
Use soft, flat, evenly distributed high-key lighting with no visible shadows. Place the subject against a completely solid pure-white background.

Corrections:
Level any head tilt, correct camera and perspective distortion, remove eyeglasses, center the face, and tidy temporary skin imperfections while preserving natural texture, age, and identity.

Final output:
Hyper-realistic official photo, sharp focus, natural unfiltered appearance, high-resolution 8K detail, portrait 3:4 aspect ratio, no text, no watermark, and no decorative elements.`
  },
  {
    id: '3',
    title: 'پکیج پرامپت‌های توسعه کامپوننت React و Tailwind CSS',
    description: 'خلق کامپوننت‌های مدرن، کاملاً Responsive و کلین‌کد برای سیستم‌های دیزاین و دیباگ هوشمند کدهای ریئکت.',
    category: 'Claude',
    model: 'Claude 3.5',
    type: 'code',
    price: 0,
    isFree: true,
    rating: 5.0,
    salesCount: 210,
    sellerName: 'کد مستر',
    sampleOutput: null,
    tags: ['React', 'Tailwind', 'کدنویسی', 'فرانت اند', 'فرمول'],
    outputPreview: {
      type: 'code',
      content: `export function Button({ children }) {\n  return (\n    <button className="bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold py-2 px-4 rounded-xl shadow-md transition-all">\n      {children}\n    </button>\n  );\n}`,
    },
    content: `Act as a Senior Full-Stack Developer specialized in React.js and Tailwind CSS. Review the code snippet, rewrite components for efficiency, apply clean code principles, optimize performance, and ensure fully responsive UI elements with modern design tokens.`
  }
];