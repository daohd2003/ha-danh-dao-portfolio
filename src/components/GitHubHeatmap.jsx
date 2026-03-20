import { motion } from 'framer-motion';
import { GitHubCalendar } from 'react-github-calendar';
import { useApp } from '../contexts/AppContext';

const GitHubHeatmap = () => {
  const { t } = useApp();
  
  const customTheme = {
    light: ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'],
    dark: ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'],
  };

  return (
    <section className="min-h-screen bg-gray-900 py-20 px-4 flex items-center">
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-12">
            <h2 className="text-4xl font-bold text-white font-mono mb-2">{t.github.title}</h2>
            <p className="text-gray-400 font-mono text-sm">github.com/daohd2003</p>
          </div>

          <div className="bg-gray-800 rounded-lg shadow-2xl overflow-hidden border border-gray-700">
            <div className="bg-gray-700 px-6 py-3 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <span className="text-gray-300 text-sm font-mono">Contribution Graph</span>
              <div className="w-16"></div>
            </div>

            <div className="bg-gray-900 p-8">
              <div className="flex justify-center">
                <GitHubCalendar
                  username="daohd2003"
                  theme={customTheme}
                  colorScheme="dark"
                  blockSize={12}
                  blockMargin={4}
                  fontSize={14}
                  style={{
                    color: '#9ca3af',
                  }}
                />
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="mt-8 text-center"
              >
                <p className="text-gray-500 font-mono text-xs">
                  Fetched from GitHub API - Real-time contribution data
                </p>
              </motion.div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
              <div className="text-gray-400 font-mono text-sm mb-2">{t.github.totalRepos}</div>
              <div className="text-green-400 font-mono text-3xl font-bold">30+</div>
            </div>
            <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
              <div className="text-gray-400 font-mono text-sm mb-2">{t.github.primaryLang}</div>
              <div className="text-blue-400 font-mono text-3xl font-bold">C#</div>
            </div>
            <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
              <div className="text-gray-400 font-mono text-sm mb-2">{t.github.activeSince}</div>
              <div className="text-purple-400 font-mono text-3xl font-bold">2021</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default GitHubHeatmap;
