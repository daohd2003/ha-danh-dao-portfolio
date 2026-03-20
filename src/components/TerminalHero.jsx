import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../contexts/AppContext';

const TerminalHero = () => {
  const { t } = useApp();
  const [commandText, setCommandText] = useState('');
  const [showResponse, setShowResponse] = useState(false);
  const [showCursor, setShowCursor] = useState(true);

  const profileImageUrl = "https://res.cloudinary.com/dhgxdjczg/image/upload/v1773973280/%E1%BA%A3nh_c%C3%A1_nh%C3%A2n_a4qpn4.jpg";

  const command = '> curl -X GET https://api.daohd.com/v1/profile';
  
  const jsonResponse = {
    name: t.hero.name,
    role: t.hero.title,
    summary: t.hero.intro
  };

  useEffect(() => {
    let charIndex = 0;
    const typingInterval = setInterval(() => {
      if (charIndex <= command.length) {
        setCommandText(command.slice(0, charIndex));
        charIndex++;
      } else {
        clearInterval(typingInterval);
        setTimeout(() => {
          setShowResponse(true);
        }, 500);
      }
    }, 50);

    return () => clearInterval(typingInterval);
  }, []);

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 530);

    return () => clearInterval(cursorInterval);
  }, []);

  const renderJSON = (obj, indent = 0) => {
    const indentStr = '  '.repeat(indent);
    const lines = [];

    lines.push(
      <span key="open-brace" className="text-gray-400">{indentStr}{'{\n'}</span>
    );

    const entries = Object.entries(obj);
    entries.forEach(([key, value], index) => {
      const isLast = index === entries.length - 1;
      const nextIndent = '  '.repeat(indent + 1);

      lines.push(
        <span key={`line-${index}`}>
          <span className="text-blue-400">{nextIndent}"{key}"</span>
          <span className="text-gray-400">: </span>
          <span className="text-orange-300">"{value}"</span>
          <span className="text-gray-400">{isLast ? '\n' : ',\n'}</span>
        </span>
      );
    });

    lines.push(
      <span key="close-brace" className="text-gray-400">{indentStr}{'}'}</span>
    );

    return lines;
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 px-4 py-20">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-gray-800 rounded-lg shadow-2xl overflow-hidden border border-gray-700">
              <div className="bg-gray-700 px-4 py-2 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <span className="text-gray-300 text-sm font-mono">bash - terminal</span>
                <div className="w-16"></div>
              </div>

              <div className="bg-gray-900 p-6 min-h-[500px] max-h-[600px] overflow-y-auto scrollbar-hide">
                <div className="font-mono text-sm leading-relaxed">
                  <div className="text-green-400 mb-2">
                    {commandText}
                    {!showResponse && (
                      <span className={`inline-block w-2 h-4 bg-green-400 ml-1 align-middle transition-opacity ${showCursor ? 'opacity-100' : 'opacity-0'}`}></span>
                    )}
                  </div>

                  {showResponse && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="text-blue-400 mb-4">Status: 200 OK</div>
                      <pre className="font-mono text-sm leading-relaxed whitespace-pre-wrap break-words mb-6">
                        <code>
                          {renderJSON(jsonResponse)}
                        </code>
                      </pre>

                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="mt-6 pt-4 border-t border-gray-800"
                      >
                        <div className="space-y-1 text-xs">
                          <div>
                            <span className="text-gray-500">[INFO]</span>
                            <span className="text-gray-400"> Booting ASP.NET Core 8 Web API...</span>
                          </div>
                          <div>
                            <span className="text-gray-500">[INFO]</span>
                            <span className="text-gray-400"> Initializing N-Layer Architecture... Dependencies injected.</span>
                          </div>
                          <div>
                            <span className="text-gray-500">[INFO]</span>
                            <span className="text-gray-400"> Connecting to SQL Server via Entity Framework Core... </span>
                            <span className="text-green-400">OK.</span>
                          </div>
                          <div>
                            <span className="text-gray-500">[INFO]</span>
                            <span className="text-gray-400"> Starting SignalR Hubs & mapping OData endpoints... </span>
                            <span className="text-green-400">Ready.</span>
                          </div>
                          <div className="mt-2">
                            <span className="text-green-400 font-bold">[STATUS]</span>
                            <span className="text-green-400 font-bold"> System ready. Currently open for .NET Backend Developer interviews.</span>
                          </div>
                        </div>
                      </motion.div>

                      <div className="mt-4 h-4 text-green-400">
                        <span className={`inline-block w-2 h-4 bg-green-400 align-middle transition-opacity ${showCursor ? 'opacity-100' : 'opacity-0'}`}></span>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-2xl opacity-20 animate-pulse"></div>
              <img
                src={profileImageUrl}
                alt={t.hero.name}
                className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full object-cover object-[40%_center] border-4 border-gray-700 shadow-2xl"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TerminalHero;
