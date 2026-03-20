import { useApp } from '../contexts/AppContext';

const Hero = () => {
  const { t } = useApp();

  const profileImageUrl = "https://res.cloudinary.com/dhgxdjczg/image/upload/v1773973280/%E1%BA%A3nh_c%C3%A1_nh%C3%A2n_a4qpn4.jpg";

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8 animate-fade-in flex justify-center items-center">
          <img
            src={profileImageUrl}
            alt={t.hero.name}
            className="w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover object-[40%_center] border-4 border-white dark:border-gray-700 shadow-2xl animate-float"
          />
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent mb-4 animate-slide-up leading-normal pb-2">
          {t.hero.name}
        </h1>
        <p className="text-xl sm:text-2xl text-gray-700 dark:text-gray-300 mb-8 font-medium animate-slide-up">
          {t.hero.title}
        </p>
        <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed animate-fade-in">
          {t.hero.intro}
        </p>
      </div>
    </section>
  );
};

export default Hero;
