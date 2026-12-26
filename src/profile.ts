declare const __HAS_CV__: boolean;

export const profile = {
  email: 'hoangphamict@gmail.com',
  github: 'https://github.com/HoangPH10',
  linkedin: 'https://www.linkedin.com/in/hoang-pham-0005821bb/',
  // null until public/CV_AI_Engineer_PhamHuyHoang.pdf is added (see vite.config.ts)
  cv: __HAS_CV__ ? `${import.meta.env.BASE_URL}CV_AI_Engineer_PhamHuyHoang.pdf` : null,
};
