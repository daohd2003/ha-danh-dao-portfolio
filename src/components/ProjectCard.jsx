import { useState, useEffect } from 'react';
import { useApp } from '../contexts/AppContext';

const ProjectCard = ({ project }) => {
  const { t } = useApp();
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
    <div className="bg-gray-900 rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-400 transform hover:-translate-y-3 border border-gray-700 hover:border-green-400 group">
      {hasImages && (
        <div className="relative h-64 overflow-hidden bg-gray-800">
          <img
            src={project.images[currentImageIndex]}
            alt={`${project.name} - ${currentImageIndex + 1}`}
            className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${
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
                <span className="text-xl">‹</span>
              </button>
              <button
                onClick={handleNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/60 hover:bg-black/80 text-white rounded-full flex items-center justify-center transition-all shadow-lg hover:scale-110"
                aria-label="Next image"
              >
                <span className="text-xl">›</span>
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
          <h3 className="text-xl font-bold text-white group-hover:text-green-400 transition-colors font-mono">
            {project.name}
          </h3>
          <span className="text-xs text-gray-400 whitespace-nowrap ml-2 bg-gray-800 px-2 py-1 rounded font-mono">
            {project.period}
          </span>
        </div>

        {project.award && (
          <div className="flex items-center gap-2 mb-3 bg-yellow-900/20 px-3 py-2 rounded border border-yellow-700">
            <span className="text-yellow-400 font-mono">★</span>
            <p className="text-sm text-yellow-300 font-semibold">
              {project.award}
            </p>
          </div>
        )}

        <p className="text-sm text-green-400 font-medium mb-3 font-mono">
          {project.role}
        </p>

        <p className="text-sm text-gray-300 mb-4 leading-relaxed">
          {project.description}
        </p>

        <div className="mb-5 p-4 bg-gray-800 rounded border border-gray-700">
          <p className="text-xs text-gray-400 font-semibold mb-2 font-mono">TECH STACK:</p>
          <p className="text-xs font-mono text-gray-300 leading-relaxed">
            {project.tech}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {project.sourceCode && (
            <a
              href={project.sourceCode}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 text-sm bg-gray-800 text-white rounded border border-gray-700 hover:border-green-400 hover:text-green-400 transition-all font-mono"
            >
              <span>{'<>'}</span>
              {t.projects.sourceCode}
            </a>
          )}
          {project.liveDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 text-sm border-2 border-green-400 text-green-400 rounded hover:bg-green-400 hover:text-gray-900 transition-all font-mono"
            >
              <span>→</span>
              {t.projects.liveDemo}
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
