import { useEffect, useRef, useState } from 'react';
import { Upload, Trash2, Image as ImageIcon, X } from 'lucide-react';
import { galleryAPI } from '../../services/api';
import EmptyState from '../../components/ui/EmptyState';
import { ConfirmModal } from '../../components/ui/Modal';
import { AnimatePresence, motion } from 'framer-motion';
import toast from 'react-hot-toast';
const categories = ['all', 'gym', 'events', 'members', 'trainers', 'facilities', 'other'];
const AdminGallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('all');
  const [uploading, setUploading] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [caption, setCaption] = useState('');
  const [uploadCat, setUploadCat] = useState('gym');
  const [preview, setPreview] = useState(null);
  const [file, setFile] = useState(null);
  const fileRef = useRef();
  const fetch = () => {
    setLoading(true);
    galleryAPI.getAll({ category: category !== 'all' ? category : undefined })
      .then(r => setImages(r.data.images || [])).catch(() => {}).finally(() => setLoading(false));
  };
  useEffect(() => { fetch(); }, [category]);
  const handleFile = (e) => {
    const f = e.target.files[0];
    if (f) { setFile(f); setPreview(URL.createObjectURL(f)); }
  };
  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('image', file); fd.append('caption', caption); fd.append('category', uploadCat);
      await galleryAPI.upload(fd);
      toast.success('Image uploaded!');
      setFile(null); setPreview(null); setCaption('');
      fetch();
    } catch { toast.error('Upload failed'); }
    finally { setUploading(false); }
  };
  const handleDelete = async () => {
    setDeleting(true);
    try { await galleryAPI.delete(deleteId); toast.success('Deleted'); setDeleteId(null); fetch(); }
    catch { toast.error('Failed'); } finally { setDeleting(false); }
  };
  return (
    <div className="space-y-6">
      <div><h1 className="font-heading font-900 text-2xl text-white">Gallery</h1>
        <p className="text-gray-500 text-sm">{images.length} image{images.length !== 1 ? 's' : ''}</p></div>
      <div className="card border-dashed border-2 border-dark-400 hover:border-lime-400/40 transition-colors">
        <div className="flex flex-col sm:flex-row gap-4 items-start">
          <div
            onClick={() => !preview && fileRef.current?.click()}
            className={`relative flex-1 min-h-[120px] rounded-xl flex flex-col items-center justify-center cursor-pointer ${preview ? '' : 'border-2 border-dashed border-dark-400 hover:border-lime-400/30'} transition-colors`}
          >
            {preview ? (
              <div className="relative w-full">
                <img src={preview} alt="Preview" className="h-40 w-full object-cover rounded-xl" />
                <button onClick={() => { setPreview(null); setFile(null); }} className="absolute top-2 right-2 w-7 h-7 rounded-lg bg-dark-900/80 flex items-center justify-center">
                  <X className="w-4 h-4 text-white" />
                </button>
              </div>
            ) : (
              <>
                <Upload className="w-8 h-8 text-gray-600 mb-2" />
                <p className="text-sm text-gray-500">Click to upload image</p>
                <p className="text-xs text-gray-600 mt-0.5">JPG, PNG, WebP up to 5MB</p>
              </>
            )}
            <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} className="hidden" />
          </div>
          <div className="flex flex-col gap-3 min-w-[200px]">
            <div>
              <label className="input-label">Caption</label>
              <input value={caption} onChange={e => setCaption(e.target.value)} placeholder="Optional caption" className="input py-2 text-sm" />
            </div>
            <div>
              <label className="input-label">Category</label>
              <select value={uploadCat} onChange={e => setUploadCat(e.target.value)} className="input py-2 text-sm">
                {categories.filter(c => c !== 'all').map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <button onClick={handleUpload} disabled={!file || uploading} className="btn-primary gap-1.5 text-sm">
              <Upload className="w-4 h-4" />
              {uploading ? 'Uploading...' : 'Upload Image'}
            </button>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {categories.map(c => (
          <button key={c} onClick={() => setCategory(c)}
            className={`px-4 py-1.5 rounded-xl text-xs font-semibold uppercase tracking-wide transition-all ${category === c ? 'bg-lime-400 text-dark-900' : 'bg-dark-700 text-gray-400 hover:bg-dark-600'}`}>
            {c === 'all' ? 'All' : c}
          </button>
        ))}
      </div>
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {[1,2,3,4,5,6,7,8].map(i => <div key={i} className="aspect-square rounded-2xl bg-dark-700 animate-pulse" />)}
        </div>
      ) : images.length === 0 ? (
        <EmptyState icon={ImageIcon} title="No images yet" description="Upload your first gallery image above." className="py-16" />
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <AnimatePresence>
            {images.map(img => (
              <motion.div key={img._id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                className="group relative aspect-square rounded-2xl overflow-hidden border border-dark-600 hover:border-lime-400/30">
                <img src={img.imageUrl?.startsWith('/') ? `http://localhost:5000${img.imageUrl}` : img.imageUrl}
                  alt={img.caption} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-all flex flex-col items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                  {img.caption && <p className="text-white text-xs font-medium px-2 text-center">{img.caption}</p>}
                  <button onClick={() => setDeleteId(img._id)} className="btn-danger px-3 py-1.5 text-xs font-semibold">
                    <Trash2 className="w-3.5 h-3.5 mr-1 inline" />Delete
                  </button>
                </div>
                <span className="absolute top-2 left-2 badge badge-pending text-[10px]">{img.category}</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
      <ConfirmModal isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} loading={deleting}
        title="Delete Image" message="Remove this image from the gallery permanently?" />
    </div>
  );
};
export default AdminGallery;
