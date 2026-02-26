import React, { useState, useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { ArrowLeft, Upload, X, Star, ChevronUp, ChevronDown } from 'lucide-react';
import api from '../../api';

export function ProjectFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;
  const { register, handleSubmit, control, setValue, watch, reset } = useForm({
    defaultValues: {
      title: '',
      slug: '',
      location: '',
      category: 'Residential',
      status: 'active',
      short_description: '',
      full_description: '',
      tags: '',
      start_date: '',
      end_date: '',
      featured: false,
      sort_order: 0,
      client: '',
      area: '',
      images: [] as { url: string; is_featured: boolean; sort_order: number }[],
    },
  });

  const images = watch('images');

  useEffect(() => {
    if (isEdit) {
      const fetchProject = async () => {
        try {
          const { data } = await api.get(`/projects/${id}`);
          // Format data for form
          reset({
            ...data,
            tags: Array.isArray(data.tags) ? data.tags.join(', ') : data.tags,
            start_date: data.start_date ? data.start_date.split('T')[0] : '',
            end_date: data.end_date ? data.end_date.split('T')[0] : '',
            images: data.images || [],
          });
        } catch (error) {
          toast.error('Failed to load project');
        }
      };
      fetchProject();
    }
  }, [id, reset, isEdit]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append('images', files[i]);
    }

    try {
      const { data } = await api.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      const newImages = data.data.map((file: any) => ({
        url: file.url,
        is_featured: images.length === 0, // First image is featured by default
        sort_order: images.length,
      }));

      setValue('images', [...images, ...newImages]);
      toast.success('Images uploaded');
    } catch (error) {
      toast.error('Upload failed');
    }
  };

  const removeImage = (index: number) => {
    const newImages = [...images];
    newImages.splice(index, 1);
    setValue('images', newImages);
  };

  const setFeaturedImage = (index: number) => {
    const newImages = images.map((img, i) => ({
      ...img,
      is_featured: i === index,
    }));
    setValue('images', newImages);
  };

  const moveImage = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === images.length - 1) return;

    const newImages = [...images];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    [newImages[index], newImages[targetIndex]] = [newImages[targetIndex], newImages[index]];

    // Update sort_order
    newImages.forEach((img, i) => img.sort_order = i);

    setValue('images', newImages);
  };

  const onSubmit = async (data: any) => {
    try {
      // Process tags
      const processedData = {
        ...data,
        tags: data.tags.split(',').map((t: string) => t.trim()).filter(Boolean),
        image: data.images.find((img: any) => img.is_featured)?.url || data.images[0]?.url || '',
      };

      if (isEdit) {
        await api.put(`/projects/${id}`, processedData);
        toast.success('Project updated');
      } else {
        await api.post('/projects', processedData);
        toast.success('Project created');
      }
      navigate('/admin/projects');
    } catch (error) {
      toast.error('Failed to save project');
    }
  };

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <div className="flex items-center space-x-4 mb-8">
        <button onClick={() => navigate('/admin/projects')} className="p-2 hover:bg-gray-100 rounded-full">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-2xl font-bold">{isEdit ? 'Edit Project' : 'New Project'}</h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 bg-white p-8 rounded-lg shadow-sm">
        {/* Basic Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1">
            <label className="text-sm font-medium">Title</label>
            <input {...register('title', { required: true })} className="w-full border rounded p-2" />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">Slug</label>
            <input {...register('slug', { required: true })} className="w-full border rounded p-2" />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">Category</label>
            <select {...register('category')} className="w-full border rounded p-2">
              <option value="Residential">Residential</option>
              <option value="Commercial">Commercial</option>
              <option value="Renovation">Renovation</option>
              <option value="Interior">Interior</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">Status</label>
            <select {...register('status')} className="w-full border rounded p-2">
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="ongoing">Ongoing</option>
              <option value="completed">Completed</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">Location</label>
            <input {...register('location')} className="w-full border rounded p-2" />
          </div>
           <div className="space-y-1">
            <label className="text-sm font-medium">Client</label>
            <input {...register('client')} className="w-full border rounded p-2" />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">Area</label>
            <input {...register('area')} className="w-full border rounded p-2" />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">Sort Order</label>
            <input type="number" {...register('sort_order')} className="w-full border rounded p-2" />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">Start Date</label>
            <input type="date" {...register('start_date')} className="w-full border rounded p-2" />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">End Date</label>
            <input type="date" {...register('end_date')} className="w-full border rounded p-2" />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium">Short Description</label>
          <textarea {...register('short_description')} className="w-full border rounded p-2 h-20" />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium">Full Description</label>
          <textarea {...register('full_description')} className="w-full border rounded p-2 h-40" />
        </div>

        <div className="space-y-1">
           <label className="text-sm font-medium">Tags (comma separated)</label>
           <input {...register('tags')} className="w-full border rounded p-2" placeholder="Luxury, Modern, Eco-friendly" />
        </div>

        <div className="flex items-center space-x-2">
          <input type="checkbox" {...register('featured')} className="h-4 w-4" />
          <label className="text-sm font-medium">Featured Project</label>
        </div>

        {/* Image Gallery */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium">Gallery</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {images.map((img, idx) => (
              <div key={idx} className="relative group aspect-square border rounded-lg overflow-hidden bg-gray-100">
                <img src={img.url} alt="Project" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center space-y-2">
                  <button type="button" onClick={() => removeImage(idx)} className="text-white hover:text-red-400"><X size={20}/></button>
                  <button type="button" onClick={() => setFeaturedImage(idx)} className={`text-white ${img.is_featured ? 'text-yellow-400' : 'hover:text-yellow-400'}`}>
                    <Star size={20} fill={img.is_featured ? "currentColor" : "none"} />
                  </button>
                  <div className="flex space-x-2">
                     <button type="button" onClick={() => moveImage(idx, 'up')} disabled={idx === 0} className="text-white disabled:opacity-30"><ChevronUp size={20}/></button>
                     <button type="button" onClick={() => moveImage(idx, 'down')} disabled={idx === images.length - 1} className="text-white disabled:opacity-30"><ChevronDown size={20}/></button>
                  </div>
                </div>
                {img.is_featured && <div className="absolute top-2 left-2 bg-yellow-400 text-white text-xs px-2 py-1 rounded">Cover</div>}
              </div>
            ))}
            <label className="border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-gold hover:bg-gold/5 transition-colors aspect-square">
              <Upload className="text-gray-400" size={24} />
              <span className="text-xs text-gray-500 mt-2">Upload Images</span>
              <input type="file" multiple accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
          </div>
        </div>

        <div className="flex justify-end pt-6 border-t">
          <button type="submit" className="bg-gold text-white px-8 py-3 rounded-lg font-bold hover:bg-gold/90 transition-colors">
            {isEdit ? 'Update Project' : 'Create Project'}
          </button>
        </div>
      </form>
    </div>
  );
}
