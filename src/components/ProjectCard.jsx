import { useState, useEffect } from 'react';
import { FaGithub, FaExternalLinkAlt, FaTrophy, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const ProjectCard = ({ project }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const hasImages = project.images && project.images.length > 0;

  useEffect(() => {
    if (!hasImages || project.images.length <= 1) return;

    const interval = setInterval(() => {
      handleNext();
    }, 4000);

    return () => clearInterval(interval);
  }, [currentImageIndex, hasImages]);

  const handleNext = () => {
    if (!hasImages) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentImageIndex((prev) => (prev + 1) % project.images.length);
      setIsTransitioning(false);
    }, 300);
  };

  const handlePrev = () => {
    if (!hasImages) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentImageIndex((prev) => (prev - 1 + project.images.length) % project.images.length);
      setIsTransitioning(false);
    }, 300);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700 group">
      {hasImages && (
        <div className="relative h-64 overflow-hidden">
          <img
            src={project.images[currentImageIndex]}
            alt={`${project.name} - ${currentImageIndex + 1}`}
            className={`w-full h-full object-cover transition-all duration-500 ${
              isTransitioning ? 'opacity-0 scale-110' : 'opacity-100 scale-100'
            }`}
          />
          
          {project.images.length > 1 && (
            <>
              <button
                onClick={handlePrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/60 hover:bg-black/80 text-white rounded-full flex items-center justify-center transition-all shadow-lg hover:scale-110"
                aria-label="Previous image"
              >
                <FaChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/60 hover:bg-black/80 text-white rounded-full flex items-center justify-center transition-all shadow-lg hover:scale-110"
                aria-label="Next image"
              >
                <FaChevronRight className="w-4 h-4" />
              </button>
              
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {project.images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setIsTransitioning(true);
                      setTimeout(() => {
                        setCurrentImageIndex(index);
                        setIsTransitioning(false);
                      }, 300);
                    }}
                    className={`w-2.5 h-2.5 rounded-full transition-all ${
                      index === currentImageIndex
                        ? 'bg-white w-8'
                        : 'bg-white/50 hover:bg-white/75'
                    }`}
                    aria-label={`Go to image ${index + 1}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      )}

      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {project.name}
          </h3>
          <span className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap ml-2 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full">
            {project.period}
          </span>
        </div>

        {project.award && (
          <div className="flex items-center gap-2 mb-3 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 px-3 py-2 rounded-lg border border-yellow-200 dark:border-yellow-800">
            <FaTrophy className="w-4 h-4 text-yellow-600 dark:text-yellow-400" />
            <p className="text-sm text-yellow-700 dark:text-yellow-300 font-semibold">
              {project.award}
            </p>
          </div>
        )}

        <p className="text-sm text-blue-600 dark:text-blue-400 font-medium mb-3">
          {project.role}
        </p>

        <p className="text-sm text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
          {project.description}
        </p>

        <div className="mb-5 p-3 bg-gradient-to-r from-gray-50 to-blue-50 dark:from-gray-700 dark:to-gray-600 rounded-lg border border-gray-200 dark:border-gray-600">
          <p className="text-xs text-gray-600 dark:text-gray-400 font-semibold mb-1">Tech Stack:</p>
          <p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed">
            {project.tech}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {project.sourceCode && (
            <a
              href={project.sourceCode}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 text-sm bg-gradient-to-r from-gray-900 to-gray-800 dark:from-white dark:to-gray-100 text-white dark:text-gray-900 rounded-lg hover:shadow-lg transition-all transform hover:scale-105 font-medium"
            >
              <FaGithub className="w-4 h-4" />
              Source Code
            </a>
          )}
          {project.liveDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 text-sm border-2 border-blue-500 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all transform hover:scale-105 font-medium"
            >
              <FaExternalLinkAlt className="w-3 h-3" />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
