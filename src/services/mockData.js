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
    price: 0, // رایگان
    sampleOutput: null,
    sellerName: 'سارا کاظمی',
    rating: 4.9,
    salesCount: 82,
    content: 'شما یک متخصص سئو و نویسنده ارشد محتوا هستید. متن زیر را بازنویسی کنید به طوری که لحن آن کاملاً طبیعی، روان و جذاب باشد و عبارات کلیدی [KEYWORD] در آن رعایت شود...'
  },
  {
    id: '3',
    title: 'پرامپت تحلیل داده و ساخت داشبورد مدیریتی',
    description: 'تحلیل داده‌های اکسل و CSV و تبدیل آنها به گزارش‌های تحلیلی استاندارد.',
    category: 'Claude',
    price: 45000,
    sampleOutput: null,
    sellerName: 'مهدی امیری',
    rating: 4.6,
    salesCount: 5,
    content: 'You are an expert Data Analyst. I will provide a CSV raw dataset. Please analyze key metrics, identify trends, detect anomalies, and format the final response into a structured executive dashboard with markdown tables.'
  },
];