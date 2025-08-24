![AasPaas Banner No Bg](https://github.com/SaiRev0/AasPaas-Nextjs/assets/96655163/db306a15-4402-4609-ab94-5698bb6aaf10)

# AasPaas - SecondHand Marketplace

Built with the Next.js 14, TypeScript, Tailwind, React-Redux & tanstack/react-query

## Description

AasPaas, a specialized e-commerce platform for IIT BHU students, distinguishes itself by promoting sustainability, reducing waste, and creating opportunities for students to earn extra income. Our platform is designed to facilitate seamless product listings, buying, and bidding experiences, catering specifically to the unique needs of the IIT BHU community. From academic essentials to electronics and fashion, AasPaas offers a streamlined solution for direct student-to-student transactions, enabling individuals to not only meet their needs but also earn money by selling items they no longer require. Embracing a culture of reuse, AasPaas provides a sustainable and financially rewarding marketplace for the student community.

## Features

- Infinite scrolling for dynamically loading products
- Authentication using NextAuth & Google
- Advanced caching using [Upstash Redis](https://upstash.com)
- Optimistic updates for a great user experience
- Modern data fetching using React-Query
- Image uploads using [Cloudinary](https://cloudinary.com/)
- ... and much more

## Getting started

To get started with this project, run

```bash
  git clone https://github.com/SaiRev0/AasPaas-Nextjs.git
```

and copy these .env.example variables into a separate .env file:

```bash
DATABASE_URL=
NEXTAUTH_SECRET=

GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
CLOUDINARY_CLOUD_NAME=

NEXTAUTH_URL=
NEXT_PUBLIC_URL=
NODE_ENV=

REDIS_URL=
REDIS_SECRET=
```

and that's all you need to get started!

## License

[MIT](https://choosealicense.com/licenses/mit/)
