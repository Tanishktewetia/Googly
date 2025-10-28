import React, { useState, useEffect, useRef } from "react";
import { Plus, Trash2, Edit2, X, Upload, Link2, Award } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import { useToast } from "../contexts/ToastContext";
import { uploadImageToSupabase, deleteImageFromSupabase } from "../../utils/supabaseUpload";
import { getJsonHeaders } from "../../utils/authHelper";

const API_URL = `${import.meta.env.VITE_API_URL}/api/gallery/items`;
const STATS_API_URL = `${import.meta.env.VITE_API_URL}/api/gallery/stats`;

interface GalleryItem {
  id: number;
  title: string;
  description: string;
  image_url: string;
  tags: string[];
  order_position: number;
  is_featured: boolean;
  is_active: boolean;
}

interface FormData {
  title: string;
  description: string;
  image_url: string;
  tags: string;
  is_featured: boolean;
  is_active: boolean;
}

interface StatItem {
  id: number;
  number: string;
  label: string;
  icon: string;
  order_position: number;
}

interface StatsFormData {
  number: string;
  label: string;
  icon: string;
}

const GalleryPageManager: React.FC = () => {
  const { isDark } = useTheme();
  const { showToast } = useToast();
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [stats, setStats] = useState<StatItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showStatsModal, setShowStatsModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingStatId, setEditingStatId] = useState<number | null>(null);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previousImageUrl, setPreviousImageUrl] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"items" | "stats">("items");

  const [formData, setFormData] = useState<FormData>({
    title: "",
    description: "",
    image_url: "",
    tags: "",
    is_featured: false,
    is_active: true,
  });

  const [statsFormData, setStatsFormData] = useState<StatsFormData>({
    number: "",
    label: "",
    icon: "Camera",
  });

  const fetchItems = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      if (response.ok) {
        const data = await response.json();
        setItems(Array.isArray(data) ? data : []);
      }
    } catch (error) {
      console.error("Error fetching gallery items:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await fetch(STATS_API_URL);
      if (response.ok) {
        const data = await response.json();
        setStats(Array.isArray(data) ? data : []);
      }
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  useEffect(() => {
    fetchItems();
    fetchStats();
  }, []);

  const handleFileUpload = async (file: File) => {
    if (!file) return;
    try {
      setUploading(true);
      const filename = `gallery-${Date.now()}-${file.name.replace(/\s+/g, "-")}`;
      const { publicUrl } = await uploadImageToSupabase(file, "gallery-items");
      setFormData(prev => ({ ...prev, image_url: publicUrl }));
      showToast("Image uploaded successfully!", "success");
    } catch (error) {
      console.error("Error uploading image:", error);
      const errorMessage = error instanceof Error ? error.message : "Failed to upload image";
      showToast(errorMessage, "error");
    } finally {
      setUploading(false);
    }
  };

  const handleAddNew = () => {
    setEditingId(null);
    setPreviousImageUrl(null);
    setFormData({
      title: "", description: "", image_url: "", tags: "", is_featured: false, is_active: true,
    });
    setShowModal(true);
  };

  const handleEdit = (item: GalleryItem) => {
    setEditingId(item.id);
    setPreviousImageUrl(item.image_url);
    setFormData({
      title: item.title,
      description: item.description,
      image_url: item.image_url,
      tags: item.tags.join(", "),
      is_featured: item.is_featured,
      is_active: item.is_active,
    });
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.description || !formData.image_url) {
      showToast("Please fill in all required fields", "error");
      return;
    }
    try {
      const payload = {
        title: formData.title,
        description: formData.description,
        image_url: formData.image_url,
        tags: formData.tags.split(",").map(t => t.trim()).filter(t => t),
        is_featured: formData.is_featured,
        is_active: formData.is_active,
        order_position: editingId ? items.find(i => i.id === editingId)?.order_position : items.length + 1,
      };
      
      const headers = getJsonHeaders();
      
      const response = editingId
        ? await fetch(`${API_URL}/${editingId}`, { 
            method: "PUT", 
            headers, 
            body: JSON.stringify(payload) 
          })
        : await fetch(API_URL, { 
            method: "POST", 
            headers, 
            body: JSON.stringify(payload) 
          });
      
      if (response.ok) {
        if (editingId && previousImageUrl && previousImageUrl !== formData.image_url) {
          try { await deleteImageFromSupabase(previousImageUrl); } catch (error) { console.error("Error deleting previous image:", error); }
        }
        fetchItems();
        setShowModal(false);
        const message = editingId ? "Gallery item updated successfully!" : "Gallery item created successfully!";
        showToast(message, "success");
      } else {
        const errorData = await response.json().catch(() => ({}));
        const errorMessage = errorData.message || errorData.error || "Failed to save gallery item";
        showToast(errorMessage, "error");
      }
    } catch (error) {
      console.error("Error saving gallery item:", error);
      const errorMessage = error instanceof Error ? error.message : "Error saving gallery item";
      showToast(errorMessage, "error");
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this item?")) return;
    try {
      const item = items.find(i => i.id === id);
      if (item?.image_url) {
        try {
          await deleteImageFromSupabase(item.image_url);
        } catch (error) {
          console.error("Error deleting image from storage:", error);
        }
      }
      const headers = getJsonHeaders();
      const response = await fetch(`${API_URL}/${id}`, { method: "DELETE", headers });
      if (response.ok) {
        fetchItems();
        showToast("Gallery item deleted successfully!", "success");
      } else {
        showToast("Failed to delete gallery item", "error");
      }
    } catch (error) {
      console.error("Error deleting item:", error);
      const errorMessage = error instanceof Error ? error.message : "Error deleting item";
      showToast(errorMessage, "error");
    }
  };

  // Stats handlers
  const handleEditStat = (stat: StatItem) => {
    setEditingStatId(stat.id);
    setStatsFormData({
      number: stat.number,
      label: stat.label,
      icon: stat.icon,
    });
    setShowStatsModal(true);
  };

  const handleStatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!statsFormData.number || !statsFormData.label) {
      showToast("Please fill in all fields", "error");
      return;
    }
    try {
      const payload = {
        number: statsFormData.number,
        label: statsFormData.label,
        icon: statsFormData.icon,
        order_position: stats.find(s => s.id === editingStatId)?.order_position,
      };
      const response = await fetch(`${STATS_API_URL}/${editingStatId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (response.ok) {
        setShowStatsModal(false);
        fetchStats();
        showToast("Stat updated successfully!", "success");
      } else {
        const errorData = await response.json().catch(() => ({}));
        const errorMessage = errorData.message || "Failed to update stat";
        showToast(errorMessage, "error");
      }
    } catch (error) {
      console.error("Error saving stat:", error);
      const errorMessage = error instanceof Error ? error.message : "Failed to save stat";
      showToast(errorMessage, "error");
    }
  };

  const handleDeleteStat = async (id: number) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      const response = await fetch(`${STATS_API_URL}/${id}`, { method: "DELETE" });
      if (response.ok) {
        fetchStats();
        showToast("Stat deleted successfully!", "success");
      } else {
        showToast("Failed to delete stat", "error");
      }
    } catch (error) {
      console.error("Error deleting stat:", error);
      const errorMessage = error instanceof Error ? error.message : "Error deleting stat";
      showToast(errorMessage, "error");
    }
  };

  return (
    <div className={`min-h-screen p-8 ${isDark ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"}`}>
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Gallery Management</h1>
            <p className={isDark ? "text-gray-400" : "text-gray-600"}>Manage gallery items and stats</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6 border-b" style={{ borderColor: isDark ? '#374151' : '#e5e7eb' }}>
          <button
            onClick={() => setActiveTab("items")}
            className={`px-4 py-2 font-medium border-b-2 transition ${
              activeTab === "items"
                ? "border-blue-500 text-blue-500"
                : `border-transparent ${isDark ? "text-gray-400 hover:text-gray-300" : "text-gray-600 hover:text-gray-700"}`
            }`}
          >
            Gallery Items
          </button>
          <button
            onClick={() => setActiveTab("stats")}
            className={`px-4 py-2 font-medium border-b-2 transition ${
              activeTab === "stats"
                ? "border-blue-500 text-blue-500"
                : `border-transparent ${isDark ? "text-gray-400 hover:text-gray-300" : "text-gray-600 hover:text-gray-700"}`
            }`}
          >
            Stats
          </button>
        </div>

        {/* Gallery Items Tab */}
        {activeTab === "items" && (
          <div>
            <div className="mb-4">
              <button
                onClick={handleAddNew}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition"
              >
                <Plus className="w-5 h-5" /> Add New Item
              </button>
            </div>
            {loading ? (
              <div className="text-center py-12">
                <div className={`inline-block px-6 py-3 rounded-lg ${isDark ? "bg-gray-800" : "bg-white"}`}>Loading gallery items...</div>
              </div>
            ) : items.length === 0 ? (
              <div className={`text-center py-12 rounded-lg ${isDark ? "bg-gray-800" : "bg-white"}`}>
                <p className="text-gray-500 mb-4">No gallery items yet.</p>
                <button onClick={handleAddNew} className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition">
                  <Plus className="w-5 h-5" /> Create First Item
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((item) => (
                  <div key={item.id} className={`rounded-lg overflow-hidden ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg hover:shadow-xl transition`}>
                <div className="relative h-48 bg-gray-200 overflow-hidden group">
                  <img src={item.image_url} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-300" onError={(e: any) => { e.target.style.backgroundColor = "#f0f0f0"; }} />
                  {item.is_featured && (<div className="absolute top-2 left-2 bg-yellow-500 text-white px-2 py-1 rounded text-xs flex items-center gap-1"><Award className="w-3 h-3" /> Featured</div>)}
                  <div className={`absolute top-2 right-2 px-2 py-1 rounded text-xs font-semibold ${item.is_active ? "bg-green-500 text-white" : "bg-red-500 text-white"}`}>{item.is_active ? "Active" : "Inactive"}</div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg mb-2 truncate">{item.title}</h3>
                  <p className={`text-sm mb-3 line-clamp-2 ${isDark ? "text-gray-400" : "text-gray-600"}`}>{item.description}</p>
                  <div className="flex gap-2">
                    <button onClick={() => handleEdit(item)} className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded transition text-sm"><Edit2 className="w-4 h-4" /> Edit</button>
                    <button onClick={() => handleDelete(item.id)} className="flex-1 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded transition text-sm"><Trash2 className="w-4 h-4" /> Delete</button>
                  </div>
                </div>
              </div>
            ))}
              </div>
            )}
          </div>
        )}

        {/* Stats Tab */}
        {activeTab === "stats" && (
          <div>
            <p className={`text-sm mb-4 ${isDark ? "text-gray-400" : "text-gray-600"}`}>Edit the gallery statistics below</p>
            {stats.length === 0 ? (
              <div className={`text-center py-12 rounded-lg ${isDark ? "bg-gray-800" : "bg-white"}`}>
                <p className={isDark ? "text-gray-400" : "text-gray-500"}>No stats available.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => (
                  <div key={stat.id} className={`rounded-lg p-4 ${isDark ? "bg-gray-800" : "bg-white"} shadow-lg hover:shadow-xl transition`}>
                    <div className="text-2xl font-bold text-blue-500 mb-2">{stat.number}</div>
                    <div className="text-sm font-medium mb-3">{stat.label}</div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditStat(stat)}
                        className="flex-1 flex items-center justify-center gap-1 bg-blue-600 hover:bg-blue-700 text-white px-2 py-1 rounded transition text-xs"
                      >
                        <Edit2 className="w-3 h-3" /> Edit
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Item Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className={`${isDark ? "bg-gray-800" : "bg-white"} rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto`}>
            <div className="p-3">
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-base font-bold">{editingId ? "Edit Item" : "Create Item"}</h2>
                <button onClick={() => setShowModal(false)} className="p-0 hover:bg-gray-200 dark:hover:bg-gray-700 rounded flex-shrink-0">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-2">
                {/* Title */}
                <div>
                  <label className="block text-xs font-medium mb-0.5">Title *</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                    className={`w-full px-2 py-1 rounded border text-xs ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300 text-gray-900"} focus:outline-none focus:ring-1 focus:ring-blue-500`}
                    placeholder="Title"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-xs font-medium mb-0.5">Description *</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    className={`w-full px-2 py-1 rounded border text-xs ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300 text-gray-900"} focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none h-16`}
                    placeholder="Description"
                  />
                </div>

                {/* Image */}
                <div>
                  <label className="block text-xs font-medium mb-1">Image *</label>
                  
                  {formData.image_url && (
                    <div className="mb-1 rounded overflow-hidden h-24 bg-gray-200">
                      <img src={formData.image_url} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}

                  {/* Upload Button */}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0])}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploading}
                    className="w-full flex items-center justify-center gap-1 border border-dashed px-2 py-1 rounded hover:bg-gray-50 dark:hover:bg-gray-700 transition disabled:opacity-50 text-xs"
                  >
                    <Upload className="w-3 h-3" />
                    {uploading ? "Uploading..." : "Upload Image"}
                  </button>

                  {/* URL Input */}
                  <div className="flex gap-1 mt-1 items-center">
                    <Link2 className="w-3 h-3 text-gray-400 flex-shrink-0" />
                    <input
                      type="url"
                      value={formData.image_url}
                      onChange={(e) => setFormData(prev => ({ ...prev, image_url: e.target.value }))}
                      className={`flex-1 px-2 py-1 rounded border text-xs ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300 text-gray-900"} focus:outline-none focus:ring-1 focus:ring-blue-500`}
                      placeholder="Or paste URL"
                    />
                  </div>
                </div>

                {/* Tags */}
                <div>
                  <label className="block text-xs font-medium mb-0.5">Tags (comma-separated)</label>
                  <input
                    type="text"
                    value={formData.tags}
                    onChange={(e) => setFormData(prev => ({ ...prev, tags: e.target.value }))}
                    className={`w-full px-2 py-1 rounded border text-xs ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300 text-gray-900"} focus:outline-none focus:ring-1 focus:ring-blue-500`}
                    placeholder="e.g., boarding, luxury"
                  />
                </div>

                {/* Checkboxes */}
                <div className="space-y-1 pt-1">
                  <label className="flex items-center gap-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.is_featured}
                      onChange={(e) => setFormData(prev => ({ ...prev, is_featured: e.target.checked }))}
                      className="w-3 h-3 rounded"
                    />
                    <span className="text-xs">Mark as Featured</span>
                  </label>
                  <label className="flex items-center gap-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.is_active}
                      onChange={(e) => setFormData(prev => ({ ...prev, is_active: e.target.checked }))}
                      className="w-3 h-3 rounded"
                    />
                    <span className="text-xs">Active</span>
                  </label>
                </div>

                {/* Buttons */}
                <div className="flex gap-2 pt-3 border-t" style={{ borderColor: isDark ? '#374151' : '#e5e7eb' }}>
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className={`flex-1 px-3 py-1 rounded border text-xs font-medium ${isDark ? "border-gray-600 hover:bg-gray-700" : "border-gray-300 hover:bg-gray-100"} transition`}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={uploading}
                    className="flex-1 px-3 py-1 rounded bg-blue-600 hover:bg-blue-700 text-white transition disabled:opacity-50 text-xs font-medium"
                  >
                    {editingId ? "Update" : "Create"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Stats Modal */}
      {showStatsModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className={`${isDark ? "bg-gray-800" : "bg-white"} rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto`}>
            <div className="p-3">
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-base font-bold">Edit Stat</h2>
                <button onClick={() => setShowStatsModal(false)} className="p-0 hover:bg-gray-200 dark:hover:bg-gray-700 rounded flex-shrink-0">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleStatSubmit} className="space-y-2">
                {/* Number */}
                <div>
                  <label className="block text-xs font-medium mb-0.5">Number *</label>
                  <input
                    type="text"
                    value={statsFormData.number}
                    onChange={(e) => setStatsFormData(prev => ({ ...prev, number: e.target.value }))}
                    className={`w-full px-2 py-1 rounded border text-xs ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300 text-gray-900"} focus:outline-none focus:ring-1 focus:ring-blue-500`}
                    placeholder="e.g., 5,000+"
                  />
                </div>

                {/* Label */}
                <div>
                  <label className="block text-xs font-medium mb-0.5">Label *</label>
                  <input
                    type="text"
                    value={statsFormData.label}
                    onChange={(e) => setStatsFormData(prev => ({ ...prev, label: e.target.value }))}
                    className={`w-full px-2 py-1 rounded border text-xs ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300 text-gray-900"} focus:outline-none focus:ring-1 focus:ring-blue-500`}
                    placeholder="e.g., Photos Shared"
                  />
                </div>

                {/* Icon */}
                <div>
                  <label className="block text-xs font-medium mb-0.5">Icon</label>
                  <select
                    value={statsFormData.icon}
                    onChange={(e) => setStatsFormData(prev => ({ ...prev, icon: e.target.value }))}
                    className={`w-full px-2 py-1 rounded border text-xs ${isDark ? "bg-gray-700 border-gray-600 text-white" : "bg-white border-gray-300 text-gray-900"} focus:outline-none focus:ring-1 focus:ring-blue-500`}
                  >
                    <option value="Camera">📷 Camera</option>
                    <option value="Play">▶️ Play</option>
                    <option value="Heart">❤️ Heart</option>
                    <option value="Users">👥 Users</option>
                    <option value="Video">🎥 Video</option>
                    <option value="Eye">👁️ Eye</option>
                    <option value="Award">🏆 Award</option>
                  </select>
                </div>

                {/* Buttons */}
                <div className="flex gap-2 pt-3 border-t" style={{ borderColor: isDark ? '#374151' : '#e5e7eb' }}>
                  <button
                    type="button"
                    onClick={() => setShowStatsModal(false)}
                    className={`flex-1 px-3 py-1 rounded border text-xs font-medium ${isDark ? "border-gray-600 hover:bg-gray-700" : "border-gray-300 hover:bg-gray-100"} transition`}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-3 py-1 rounded bg-blue-600 hover:bg-blue-700 text-white transition text-xs font-medium"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GalleryPageManager;
