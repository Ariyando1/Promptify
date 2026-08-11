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
    title: 'پرامپت طراحی پرتره سینمایی با نورپردازی دراماتیک',
    description: 'خروجی‌های بسیار رئال و حرفه‌ای برای عکاسی پرتره و کانسپت آرت سینمایی.',
    category: 'Midjourney',
    price: 65000,
    sampleOutput: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop',
    sellerName: 'آرش رضایی',
    rating: 4.8,
    salesCount: 14,
    content: 'A high detailed portrait of a cyberpunk character, dramatic cinematic lighting, photorealistic, 8k resolution, shot on 35mm lens --ar 16:9 --v 6.0'
  },
  {
    id: '2',
    title: 'دستیار حرفه‌ای بازنویسی و سئو مقالات فارسی',
    description: 'تولید محتوای متنی با لحن کاملاً انسانی، رعایت اصول سئو و بدون لحن ترجمه‌ای.',
    category: 'ChatGPT',
    price: 0,
    sampleOutput: null,
    sellerName: 'سارا کاظمی',
    rating: 4.9,
    salesCount: 82,
    content: 'شما یک متخصص سئو و نویسنده ارشد محتوا هستید. متن زیر را بازنویسی کنید به طوری که لحن آن کاملاً طبیعی، روان و جذاب باشد و عبارات کلیدی اصلی در آن رعایت شود...'
  },
  {
    id: '3',
    title: 'پرامپت تحلیل داده و ساخت داشبورد مدیریتی',
    description: 'تحلیل داده‌های اکسل و CSV و تبدیل آن‌ها به گزارش‌های تحلیلی استاندارد.',
    category: 'Claude',
    price: 45000,
    sampleOutput: null,
    sellerName: 'مهدی امیری',
    rating: 4.6,
    salesCount: 5,
    content: 'You are an expert Data Analyst. I will provide a CSV dataset. Analyze key metrics, identify trends, detect anomalies, and format the response into a structured executive dashboard.'
  },
  {
    id: '4',
    title: 'طراحی لوگوی مینیمال و وکتوری برند تجاری',
    description: 'ساخت لوگوهای مدرن، تخت و مینیمال برای استارتاپ‌ها و کسب‌وکارها.',
    category: 'Midjourney',
    price: 50000,
    sampleOutput: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&auto=format&fit=crop',
    sellerName: 'رضا علوی',
    rating: 4.7,
    salesCount: 29,
    content: 'Minimalist flat vector logo of a Tech Startup, modern geometry, clean lines, white background, vector style, graphic design --no shadows shading photo --v 6.0'
  },
  {
    id: '5',
    title: 'معمار کد React و Node.js برای دیباگ و Refactor',
    description: 'بررسی هوشمند کد، کشف باگ‌های امنیتی و بهینه‌سازی Performance کامپوننت‌ها.',
    category: 'ChatGPT',
    price: 35000,
    sampleOutput: null,
    sellerName: 'امیرحسین',
    rating: 5.0,
    salesCount: 41,
    content: 'Act as a Senior Full-Stack Developer specialized in React.js and Node.js. Review the following snippet for memory leaks, performance bottlenecks, and security flaws...'
  },
  {
    id: '6',
    title: 'پرامپت خلق کاراکتر ۳ بعدی به سبک پپکسار',
    description: 'طراحی شخصیت‌های انیمیشنی دوست‌داشتنی با جزئیات بالا و متریال ۳ بعدی.',
    category: 'DALL-E',
    price: 40000,
    sampleOutput: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=500&auto=format&fit=crop',
    sellerName: 'نیلوفر طاهری',
    rating: 4.9,
    salesCount: 19,
    content: 'A cute 3D character of a young scientist holding a glowing flask, Pixar animation style, soft lighting, octane render, vibrant colors, clean background.'
  },
  {
    id: '7',
    title: 'نویسنده سناریو و استوری‌بورد برای ویدیوهای یوتیوب',
    description: 'تولید اسکریپت کامل ویدیو همراه با قلاب ابتدایی (Hook) و بهینه‌سازی تعامل.',
    category: 'ChatGPT',
    price: 0,
    sampleOutput: null,
    sellerName: 'سارا کاظمی',
    rating: 4.5,
    salesCount: 63,
    content: 'You are a viral YouTube scriptwriter. Write a 5-minute video script about [TOPIC]. Include a strong 10-second hook, pacing visual cues, and a clear call to action.'
  },
  {
    id: '8',
    title: 'پرامپت عکاسی تبلیغاتی محصول (Product Photography)',
    description: 'ایجاد پس‌زمینه‌های لاکچری و حرفه‌ای برای محصولات فروشگاهی.',
    category: 'Midjourney',
    price: 75000,
    sampleOutput: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop',
    sellerName: 'آرش رضایی',
    rating: 4.8,
    salesCount: 37,
    content: 'Commercial product photography of a luxury perfume bottle, placement on smooth podium stone, natural sunlight and shadows, minimalist aesthetic, 8k --ar 4:5 --v 6.0'
  },
  {
    id: '9',
    title: 'تولید ایمیل‌های فروش و مارکتینگ با نرخ تبدیل بالا',
    description: 'نوشتن کمپین‌های ایمیلی هدفمند جهت افزایش فروش و تعامل خریداران.',
    category: 'Claude',
    price: 30000,
    sampleOutput: null,
    sellerName: 'مهدی امیری',
    rating: 4.4,
    salesCount: 11,
    content: 'Write a 3-part cold email sequence targeting B2B SaaS executives. Focus on pain points, present high-value solutions without sounding spammy, and offer a frictionless Call to Action.'
  }
];