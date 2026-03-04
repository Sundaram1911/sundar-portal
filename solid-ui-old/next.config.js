/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/',
        destination: '/auth/login',
        permanent: false, // Set to true if you want it to be a permanent redirect (301)
      },
    ];
  },
  env: {
    API_URL: process.env.API_URL,
    NEXTAUTH_URL: process.env.NEXTAUTH_URL,
    NEXT_PUBLIC_BACKEND_API_URL: process.env.NEXT_PUBLIC_BACKEND_API_URL,
    DB_LOCAL_URI: "mongodb://root:Unicorn3214@127.0.0.1:27017/bookit-v2",
    DB_URI: "",

    NEXT_PUBLIC_ENABLE_CUSTOM_HEADER_FOOTER: process.env.NEXT_PUBLIC_ENABLE_CUSTOM_HEADER_FOOTER,
    SOLID_APP_TITLE: process.env.NEXT_PUBLIC_SOLID_APP_TITLE,
    SOLID_APP_DESCRIPTION: process.env.NEXT_PUBLIC_SOLID_APP_DESCRIPTION,
    NEXT_PUBLIC_DEFAULT_MENU_KEY: process.env.NEXT_PUBLIC_DEFAULT_MENU_KEY,

    STRIPE_WEBHOOK_SECRET: "",
    STRIPE_SECRET_KEY: "",

    CLOUDINARY_CLOUD_NAME: "",
    CLOUDINARY_API_KEY: "",
    CLOUDINARY_API_SECRET: "",

    SMTP_HOST: "sandbox.smtp.mailtrap.io",
    SMTP_PORT: "2525",
    SMTP_USER: "",
    SMTP_PASSWORD: "",
    SMTP_FROM_EMAIL: "noreply@bookit.com",
    SMTP_FROM_NAME: "BookIT",

    GEOCODER_PROVIDER: "mapquest",
    GEOCODER_API_KEY: "scvcvd",
    MAPBOX_ACCESS_TOKEN: "sdvsdfds",

    NEXTAUTH_SECRET: "KSDFJKLSDJFLKSDFJSLDKF934KJLDJGDLKGFJDF",
    REVALIDATE_TOKEN: "JK34J50JSDKFLJSDKF034I5DKFJSDK4IJFKSDJFL",

    BASE_FRONTEND_APPLICATION: 'https://uat-fe.radix.logicloop.io/'
  },
  images: {
    domains: ["res.cloudinary.com"],
    remotePatterns: getRemotePatterns(),
  },
};

function getRemotePatterns(){
  try {
    return JSON.parse(process.env.NEXT_PUBLIC_REMOTE_PATTERNS || '[]');
  } catch (error) {
    return [];
  }
}




module.exports = nextConfig;
