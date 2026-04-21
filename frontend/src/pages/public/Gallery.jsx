import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image, X, Filter } from 'lucide-react';
import { galleryAPI } from '../../services/api';
import EmptyState from '../../components/ui/EmptyState';
const categories = ['all', 'gym', 'events', 'members', 'trainers', 'facilities', 'other'];
const Gallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('all');
  const [lightbox, setLightbox] = useState(null);
  useEffect(() => {
    galleryAPI.getAll({ category: category !== 'all' ? category : undefined })
      .then(r => setImages(r.data.images || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [category]);
  return (
    <div className="bg-dark-900 pt-20">
      <section className="py-24 bg-grid">
        <div className="page-container text-center">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="section-label block mb-3">Visual Journey</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="section-title text-white mb-4">PHOTO <span className="text-lime-400">GALLERY</span></motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-lg mx-auto">Glimpses of our world-class facility, events, and your fellow champions in action.</motion.p>
        </div>
      </section>
      <section className="py-12">
        <div className="page-container">
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {categories.map(cat => (
              <button key={cat} onClick={() => { setCategory(cat); setLoading(true); }}
                className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all ${
                  category === cat ? 'bg-lime-400 text-dark-900' : 'bg-dark-700 text-gray-400 hover:bg-dark-600 hover:text-white'
                }`}
              >
                {cat === 'all' ? 'All Photos' : cat}
              </button>
            ))}
          </div>
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className={`rounded-2xl bg-dark-700 animate-pulse ${i % 3 === 0 ? 'aspect-square' : 'aspect-[4/3]'}`} />
              ))}
            </div>
          ) : images.length === 0 ? (
            <EmptyState
              icon={Image}
              title="Gallery Coming Soon"
              description="No photos have been uploaded yet. Our admin team is curating the best moments to share with you."
              className="py-16"
            />
          ) : (
            <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
              {images.map((img, i) => (
                <motion.div
                  key={img._id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => setLightbox(img)}
                  className="break-inside-avoid rounded-2xl overflow-hidden cursor-pointer group relative mb-4"
                >
                  <img
                    src={img.imageUrl.startsWith('/') ? `http://localhost:5000${img.imageUrl}` : img.imageUrl}
                    alt={img.caption || 'Gallery'}
                    className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  {img.caption && (
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-end p-4">
                      <p className="text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0">{img.caption}</p>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
              onClick={e => e.stopPropagation()}
              className="relative max-w-4xl max-h-[90vh]"
            >
              <img
                src={lightbox.imageUrl.startsWith('/') ? `http://localhost:5000${lightbox.imageUrl}` : lightbox.imageUrl}
                alt={lightbox.caption}
                className="max-w-full max-h-[80vh] rounded-2xl object-contain"
              />
              {lightbox.caption && (
                <p className="text-white text-sm text-center mt-4 font-medium">{lightbox.caption}</p>
              )}
              <button onClick={() => setLightbox(null)}
                className="absolute -top-4 -right-4 w-9 h-9 rounded-full bg-dark-700 border border-dark-500 flex items-center justify-center hover:bg-dark-600">
                <X className="w-4 h-4 text-white" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
export default Gallery;
