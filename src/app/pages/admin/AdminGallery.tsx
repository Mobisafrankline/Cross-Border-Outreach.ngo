import { useState, useEffect, useRef } from "react";
import {
  Upload,
  Image as ImageIcon,
  Trash2,
  Search,
  X,
  Loader2,
  AlertCircle,
  Folder,
  Plus,
  Video as VideoIcon,
  Play,
  ExternalLink,
  CheckCircle2,
  Film
} from "lucide-react";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import {
  supabase,
  getEventArchives,
  createEventArchive,
  deleteEventArchive,
  EventArchive,
  getVideos,
  createVideo,
  deleteVideo,
  Video,
  extractDriveFileId,
  getDriveEmbedUrl
} from "../../../lib/supabase";

export default function AdminGallery() {
  const [activeTab, setActiveTab] = useState<"images" | "videos" | "archives">("images");

  // --- Images State ---
  const [images, setImages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [uploadTitle, setUploadTitle] = useState("");
  const [uploadCategory, setUploadCategory] = useState("community");
  const [uploadAlt, setUploadAlt] = useState("");
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // --- Videos State (Google Drive Hosted) ---
  const [videos, setVideos] = useState<Video[]>([]);
  const [videoLoading, setVideoLoading] = useState(true);
  const [uploadVideoOpen, setUploadVideoOpen] = useState(false);
  const [videoSaving, setVideoSaving] = useState(false);
  const [videoTitle, setVideoTitle] = useState("");
  const [videoCategory, setVideoCategory] = useState("community");
  const [videoDesc, setVideoDesc] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [videoError, setVideoError] = useState<string | null>(null);
  const [previewVideo, setPreviewVideo] = useState<Video | null>(null);

  // --- Archives State ---
  const [archives, setArchives] = useState<EventArchive[]>([]);
  const [archiveLoading, setArchiveLoading] = useState(true);
  const [uploadArchiveOpen, setUploadArchiveOpen] = useState(false);
  const [archiveSaving, setArchiveSaving] = useState(false);
  const [archiveTitle, setArchiveTitle] = useState("");
  const [archiveDate, setArchiveDate] = useState("");
  const [archiveDesc, setArchiveDesc] = useState("");
  const [archiveUrl, setArchiveUrl] = useState("");
  const [archiveError, setArchiveError] = useState<string | null>(null);

  const categories = ["all", "community", "education", "healthcare", "food", "economic"];

  useEffect(() => {
    fetchImages();
    fetchVideos();
    fetchArchives();
  }, []);

  const fetchImages = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("gallery_images")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error && data) {
      setImages(data);
    }
    setLoading(false);
  };

  const fetchVideos = async () => {
    setVideoLoading(true);
    const { data, error } = await getVideos();
    if (!error && data) {
      setVideos(data);
    }
    setVideoLoading(false);
  };

  const fetchArchives = async () => {
    setArchiveLoading(true);
    const { data, error } = await getEventArchives();
    if (!error && data) {
      setArchives(data);
    }
    setArchiveLoading(false);
  };

  // Filtered collections
  const filteredImages = images.filter((img) => {
    const matchesCategory = selectedCategory === "all" || img.category === selectedCategory;
    const matchesSearch =
      (img.alt || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (img.title || "").toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const filteredVideos = videos.filter((vid) => {
    const matchesCategory = selectedCategory === "all" || vid.category === selectedCategory;
    const matchesSearch =
      vid.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (vid.description || "").toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const filteredArchives = archives.filter(
    (arc) =>
      arc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (arc.description || "").toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDeleteImage = async (id: string) => {
    if (confirm("Are you sure you want to delete this image?")) {
      const { error } = await supabase.from("gallery_images").delete().eq("id", id);
      if (!error) {
        setImages(images.filter((img) => img.id !== id));
      } else {
        alert("Failed to delete image.");
      }
    }
  };

  const handleDeleteVideo = async (id: string) => {
    if (confirm("Are you sure you want to delete this video?")) {
      const { error } = await deleteVideo(id);
      if (!error) {
        setVideos(videos.filter((vid) => vid.id !== id));
      } else {
        alert("Failed to delete video.");
      }
    }
  };

  const handleDeleteArchive = async (id: string) => {
    if (confirm("Are you sure you want to delete this event archive?")) {
      const { error } = await deleteEventArchive(id);
      if (!error) {
        setArchives(archives.filter((arc) => arc.id !== id));
      } else {
        alert("Failed to delete archive.");
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUploadImage = async () => {
    if (!file) {
      setError("Please select a file to upload.");
      return;
    }
    setUploading(true);
    setError(null);
    try {
      const fileExt = file.name.split(".").pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("images")
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const {
        data: { publicUrl },
      } = supabase.storage.from("images").getPublicUrl(filePath);

      const { error: dbError } = await supabase.from("gallery_images").insert({
        url: publicUrl,
        title: uploadTitle,
        category: uploadCategory,
        alt: uploadAlt,
        uploaded_by: (await supabase.auth.getUser()).data.user?.id,
      });

      if (dbError) throw dbError;

      setUploadModalOpen(false);
      setFile(null);
      setUploadTitle("");
      setUploadCategory("community");
      setUploadAlt("");
      fetchImages();
    } catch (err: any) {
      setError(err.message || "Failed to upload image.");
    } finally {
      setUploading(false);
    }
  };

  const handleSaveVideo = async () => {
    if (!videoTitle.trim() || !videoUrl.trim()) {
      setVideoError("Please provide both a Title and a Google Drive URL.");
      return;
    }

    const fileId = extractDriveFileId(videoUrl.trim());
    if (!fileId) {
      setVideoError(
        "Invalid Google Drive link format. Please provide a standard shareable Google Drive link (e.g., https://drive.google.com/file/d/.../view)."
      );
      return;
    }

    setVideoSaving(true);
    setVideoError(null);
    try {
      const { error } = await createVideo({
        title: videoTitle.trim(),
        description: videoDesc.trim(),
        category: videoCategory,
        drive_url: videoUrl.trim(),
        drive_file_id: fileId,
        uploaded_by: (await supabase.auth.getUser()).data.user?.id,
      });

      if (error) throw error;

      setUploadVideoOpen(false);
      setVideoTitle("");
      setVideoCategory("community");
      setVideoDesc("");
      setVideoUrl("");
      fetchVideos();
    } catch (err: any) {
      setVideoError(err.message || "Failed to save video.");
    } finally {
      setVideoSaving(false);
    }
  };

  const handleSaveArchive = async () => {
    if (!archiveTitle || !archiveDate || !archiveUrl) {
      setArchiveError("Please fill in all required fields (Title, Date, URL).");
      return;
    }
    setArchiveSaving(true);
    setArchiveError(null);
    try {
      const { error } = await createEventArchive({
        title: archiveTitle,
        date: archiveDate,
        description: archiveDesc,
        drive_url: archiveUrl,
      });
      if (error) throw error;

      setUploadArchiveOpen(false);
      setArchiveTitle("");
      setArchiveDate("");
      setArchiveDesc("");
      setArchiveUrl("");
      fetchArchives();
    } catch (err: any) {
      setArchiveError(err.message || "Failed to save archive.");
    } finally {
      setArchiveSaving(false);
    }
  };

  // Real-time file ID extraction for video modal preview
  const currentModalFileId = videoUrl ? extractDriveFileId(videoUrl) : null;

  return (
    <div className="flex-1 bg-sky-50 text-navy-900 pb-12">
      {/* ── Top Header ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ImageIcon className="w-8 h-8 text-[#F5B800]" />
            <div>
              <h1 className="text-3xl font-bold text-navy-900 font-playfair">Gallery & Media Management</h1>
              <p className="text-slate-500 font-medium">
                Manage photos, Google Drive videos, and event archives
              </p>
            </div>
          </div>

          {/* Action button adapts to active tab */}
          <div className="flex items-center gap-3">
            {activeTab === "images" && (
              <button
                onClick={() => setUploadModalOpen(true)}
                className="flex items-center gap-2 px-6 py-3 bg-[#F5B800] hover:bg-[#032B45] text-white rounded-xl font-bold transition-all shadow-sm"
              >
                <Upload className="w-5 h-5" />
                Upload Image
              </button>
            )}
            {activeTab === "videos" && (
              <button
                onClick={() => setUploadVideoOpen(true)}
                className="flex items-center gap-2 px-6 py-3 bg-[#F5B800] hover:bg-[#032B45] text-white rounded-xl font-bold transition-all shadow-sm"
              >
                <Plus className="w-5 h-5" />
                Add Drive Video
              </button>
            )}
            {activeTab === "archives" && (
              <button
                onClick={() => setUploadArchiveOpen(true)}
                className="flex items-center gap-2 px-6 py-3 bg-[#F5B800] hover:bg-[#032B45] text-white rounded-xl font-bold transition-all shadow-sm"
              >
                <Plus className="w-5 h-5" />
                Add Archive Link
              </button>
            )}
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-6 mt-6 border-b border-slate-200">
          <button
            onClick={() => setActiveTab("images")}
            className={`pb-3 px-1 text-sm font-bold transition-colors border-b-2 -mb-[1px] flex items-center gap-2 ${
              activeTab === "images"
                ? "border-[#F5B800] text-[#F5B800]"
                : "border-transparent text-slate-500 hover:text-navy-900"
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            Gallery Images ({images.length})
          </button>
          <button
            onClick={() => setActiveTab("videos")}
            className={`pb-3 px-1 text-sm font-bold transition-colors border-b-2 -mb-[1px] flex items-center gap-2 ${
              activeTab === "videos"
                ? "border-[#F5B800] text-[#F5B800]"
                : "border-transparent text-slate-500 hover:text-navy-900"
            }`}
          >
            <VideoIcon className="w-4 h-4" />
            Google Drive Videos ({videos.length})
          </button>
          <button
            onClick={() => setActiveTab("archives")}
            className={`pb-3 px-1 text-sm font-bold transition-colors border-b-2 -mb-[1px] flex items-center gap-2 ${
              activeTab === "archives"
                ? "border-[#F5B800] text-[#F5B800]"
                : "border-transparent text-slate-500 hover:text-navy-900"
            }`}
          >
            <Folder className="w-4 h-4" />
            Event Archives ({archives.length})
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Filters and Search */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search input */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F5B800] focus:border-transparent outline-none"
                  placeholder={`Search ${activeTab}...`}
                />
              </div>
            </div>

            {/* Category Filter (Images & Videos) */}
            {(activeTab === "images" || activeTab === "videos") && (
              <div className="flex gap-2 flex-wrap">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-lg font-semibold capitalize transition-all ${
                      selectedCategory === cat
                        ? "bg-[#F5B800] text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Results Count */}
          <div className="mt-4 text-sm text-gray-600">
            Showing{" "}
            {activeTab === "images"
              ? filteredImages.length
              : activeTab === "videos"
              ? filteredVideos.length
              : filteredArchives.length}{" "}
            of{" "}
            {activeTab === "images"
              ? images.length
              : activeTab === "videos"
              ? videos.length
              : archives.length}{" "}
            items
          </div>
        </div>

        {/* ── Content Area ── */}
        {activeTab === "images" ? (
          /* ── Images Grid ── */
          loading ? (
            <div className="flex justify-center items-center py-24">
              <Loader2 className="w-10 h-10 text-[#F5B800] animate-spin" />
            </div>
          ) : filteredImages.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredImages.map((image) => (
                <div
                  key={image.id}
                  className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden group hover:shadow-lg transition-shadow"
                >
                  <div className="aspect-square overflow-hidden bg-gray-100">
                    <ImageWithFallback
                      src={image.url}
                      alt={image.alt}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-semibold text-navy-900 text-sm line-clamp-2 flex-1 font-playfair">
                        {image.alt || image.title}
                      </h3>
                      <span className="px-2 py-1 bg-blue-100 text-[#F5B800] text-xs rounded-full font-semibold capitalize flex-shrink-0">
                        {image.category}
                      </span>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <button
                        onClick={() => handleDeleteImage(image.id)}
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors text-sm font-semibold"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <ImageIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-navy-900 mb-2 font-playfair">No images found</h3>
              <p className="text-gray-600">Try adjusting your filters or upload new images</p>
            </div>
          )
        ) : activeTab === "videos" ? (
          /* ── Google Drive Videos Grid ── */
          videoLoading ? (
            <div className="flex justify-center items-center py-24">
              <Loader2 className="w-10 h-10 text-[#F5B800] animate-spin" />
            </div>
          ) : filteredVideos.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVideos.map((video) => {
                const fileId = video.drive_file_id || extractDriveFileId(video.drive_url);
                const embedUrl = fileId ? getDriveEmbedUrl(fileId) : null;

                return (
                  <div
                    key={video.id}
                    className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col"
                  >
                    {/* Video Player or Thumbnail */}
                    <div className="relative aspect-video bg-navy-950 flex items-center justify-center overflow-hidden">
                      {embedUrl ? (
                        <iframe
                          src={embedUrl}
                          title={video.title}
                          className="w-full h-full border-0 pointer-events-none"
                          allow="autoplay"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center text-slate-400 p-4 text-center">
                          <Film className="w-12 h-12 mb-2 opacity-50" />
                          <span className="text-xs">Google Drive Video</span>
                        </div>
                      )}

                      {/* Play overlay button to preview */}
                      <button
                        onClick={() => setPreviewVideo(video)}
                        className="absolute inset-0 bg-navy-900/40 hover:bg-navy-900/20 backdrop-blur-[1px] flex items-center justify-center transition-all group"
                        title="Click to play preview"
                      >
                        <div className="w-14 h-14 rounded-full bg-[#F5B800] text-navy-900 flex items-center justify-center group-hover:scale-110 shadow-lg transition-transform">
                          <Play className="w-6 h-6 fill-current ml-0.5" />
                        </div>
                      </button>
                    </div>

                    <div className="p-5 flex flex-col flex-1">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="font-bold text-navy-900 text-base line-clamp-1 font-playfair">
                          {video.title}
                        </h3>
                        <span className="px-2.5 py-0.5 bg-amber-50 text-[#F5B800] border border-amber-200 text-xs rounded-full font-bold capitalize shrink-0">
                          {video.category}
                        </span>
                      </div>

                      {video.description && (
                        <p className="text-sm text-slate-600 line-clamp-2 mb-4 flex-1">
                          {video.description}
                        </p>
                      )}

                      <div className="flex items-center gap-2 mt-auto pt-3 border-t border-slate-100">
                        <button
                          onClick={() => setPreviewVideo(video)}
                          className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-sky-50 hover:bg-sky-100 text-[#032B45] rounded-lg transition-colors text-sm font-semibold"
                        >
                          <Play className="w-4 h-4" />
                          Preview
                        </button>
                        <a
                          href={video.drive_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 text-slate-500 hover:text-navy-900 hover:bg-slate-100 rounded-lg transition-colors"
                          title="Open original Drive link"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                        <button
                          onClick={() => handleDeleteVideo(video.id)}
                          className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete video"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-2xl border border-gray-200">
              <VideoIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-navy-900 mb-2 font-playfair">
                No videos added yet
              </h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                Host your videos on Google Drive and link them here to display them across your NGO website.
              </p>
              <button
                onClick={() => setUploadVideoOpen(true)}
                className="px-6 py-2.5 bg-[#F5B800] hover:bg-[#032B45] text-white rounded-xl font-bold transition-all shadow-sm"
              >
                + Add First Video
              </button>
            </div>
          )
        ) : (
          /* ── Archives Grid ── */
          archiveLoading ? (
            <div className="flex justify-center items-center py-24">
              <Loader2 className="w-10 h-10 text-[#F5B800] animate-spin" />
            </div>
          ) : filteredArchives.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArchives.map((archive) => (
                <div
                  key={archive.id}
                  className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all group flex flex-col h-full"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 shrink-0 bg-sky-50 text-[#F5B800] rounded-xl flex items-center justify-center">
                      <Folder className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-navy-900 line-clamp-2">{archive.title}</h4>
                      <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">
                        {archive.date}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-2 flex-grow mb-6">
                    {archive.description}
                  </p>
                  <div className="flex gap-2 mt-auto">
                    <a
                      href={archive.drive_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2 text-center bg-sky-50 text-[#032B45] font-semibold rounded-lg hover:bg-blue-100 transition-colors text-sm"
                    >
                      Test Link
                    </a>
                    <button
                      onClick={() => handleDeleteArchive(archive.id)}
                      className="flex-1 py-2 text-center bg-red-50 text-red-600 font-semibold rounded-lg hover:bg-red-100 transition-colors text-sm flex items-center justify-center gap-1"
                    >
                      <Trash2 className="w-4 h-4" /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <Folder className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-navy-900 mb-2 font-playfair">
                No event archives found
              </h3>
              <p className="text-gray-600">Add a Google Drive link to get started</p>
            </div>
          )
        )}
      </div>

      {/* ── Add Video Modal (Google Drive Hosted) ── */}
      {uploadVideoOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 sm:p-6 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-[#F5B800] flex items-center justify-center">
                  <VideoIcon className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-navy-900 font-playfair">Add Google Drive Video</h2>
                  <p className="text-xs text-slate-500">Host video on Drive, embed & stream on your site</p>
                </div>
              </div>
              <button
                onClick={() => setUploadVideoOpen(false)}
                className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              {/* Instructions banner */}
              <div className="p-4 bg-sky-50 border border-sky-200 rounded-2xl text-sm text-slate-700 space-y-2">
                <div className="font-bold text-[#032B45] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#F5B800]" />
                  How to link a video hosted on Google Drive:
                </div>
                <ol className="list-decimal list-inside space-y-1 text-xs text-slate-600 ml-1">
                  <li>Upload your MP4 / video file to your <strong>Google Drive</strong>.</li>
                  <li>Right-click the video file &rarr; select <strong>Share</strong>.</li>
                  <li>Under <em>General access</em>, change to <strong>"Anyone with the link"</strong> (Viewer).</li>
                  <li>Click <strong>Copy link</strong> and paste it into the field below.</li>
                </ol>
              </div>

              {videoError && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3 text-red-700">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <p className="text-sm font-medium">{videoError}</p>
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Video Title *
                </label>
                <input
                  type="text"
                  value={videoTitle}
                  onChange={(e) => setVideoTitle(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F5B800] focus:border-transparent outline-none"
                  placeholder="e.g. Nairobi Flood Relief Outreach Highlights"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Category
                </label>
                <select
                  value={videoCategory}
                  onChange={(e) => setVideoCategory(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F5B800] focus:border-transparent outline-none"
                >
                  <option value="community">Community</option>
                  <option value="education">Education</option>
                  <option value="healthcare">Healthcare</option>
                  <option value="food">Food Support</option>
                  <option value="economic">Economic Empowerment</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Google Drive Video URL *
                </label>
                <input
                  type="url"
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F5B800] focus:border-transparent outline-none"
                  placeholder="https://drive.google.com/file/d/1A2B3C.../view?usp=sharing"
                />
              </div>

              {/* Live Preview Box */}
              {currentModalFileId ? (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Google Drive File ID recognized: {currentModalFileId}
                    </span>
                    <span>Live Preview</span>
                  </div>
                  <div className="aspect-video w-full rounded-xl overflow-hidden border border-slate-300 bg-black">
                    <iframe
                      src={getDriveEmbedUrl(currentModalFileId)}
                      title="Preview"
                      className="w-full h-full border-0"
                      allow="autoplay"
                    />
                  </div>
                </div>
              ) : videoUrl ? (
                <p className="text-xs text-amber-600">
                  Could not identify file ID from this URL yet. Ensure it is a file share link like <code>https://drive.google.com/file/d/ID/view</code>.
                </p>
              ) : null}

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Description (optional)
                </label>
                <textarea
                  value={videoDesc}
                  onChange={(e) => setVideoDesc(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F5B800] focus:border-transparent outline-none resize-none"
                  placeholder="Short description of what happens in this video..."
                />
              </div>

              <div className="flex gap-3 pt-4 border-t border-gray-100">
                <button
                  onClick={() => setUploadVideoOpen(false)}
                  className="flex-1 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-semibold transition-colors"
                  disabled={videoSaving}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveVideo}
                  disabled={videoSaving}
                  className="flex-1 px-6 py-3 bg-[#F5B800] hover:bg-[#032B45] text-white rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {videoSaving ? <Loader2 className="w-5 h-5 animate-spin" /> : "Save Drive Video"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Preview Video Modal Player ── */}
      {previewVideo && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 sm:p-6 backdrop-blur-md"
          onClick={() => setPreviewVideo(null)}
        >
          <div
            className="bg-navy-950 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-slate-700"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 sm:p-6 border-b border-slate-800 flex items-center justify-between text-white">
              <div>
                <h3 className="text-xl font-bold font-playfair">{previewVideo.title}</h3>
                <span className="text-xs text-amber-400 capitalize font-medium">{previewVideo.category}</span>
              </div>
              <button
                onClick={() => setPreviewVideo(null)}
                className="w-9 h-9 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-video w-full bg-black">
              {previewVideo.drive_file_id || extractDriveFileId(previewVideo.drive_url) ? (
                <iframe
                  src={getDriveEmbedUrl(
                    previewVideo.drive_file_id || extractDriveFileId(previewVideo.drive_url)!
                  )}
                  title={previewVideo.title}
                  className="w-full h-full border-0"
                  allow="autoplay"
                />
              ) : (
                <div className="flex items-center justify-center h-full text-slate-400">
                  Video cannot be embedded.
                </div>
              )}
            </div>

            {previewVideo.description && (
              <div className="p-4 bg-navy-900 border-t border-slate-800 text-slate-300 text-sm">
                {previewVideo.description}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── Upload Image Modal ── */}
      {uploadModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-6">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-navy-900 font-playfair">Upload Images</h2>
              <button
                onClick={() => setUploadModalOpen(false)}
                className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="p-6">
              {error && (
                <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3 text-red-700">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <p className="text-sm font-medium">{error}</p>
                </div>
              )}

              <input
                type="file"
                accept="image/*"
                className="hidden"
                ref={fileInputRef}
                onChange={handleFileChange}
              />
              <div
                className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-blue-500 transition-colors cursor-pointer"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-navy-900 mb-2 font-playfair">
                  {file ? file.name : "Drop images here or click to browse"}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Supports: JPG, PNG, WebP (Max 5MB per file)
                </p>
                <button
                  type="button"
                  className="px-6 py-3 bg-[#F5B800] hover:bg-[#032B45] text-white rounded-lg font-semibold transition-colors"
                >
                  {file ? "Change File" : "Select Files"}
                </button>
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Image Title
                  </label>
                  <input
                    type="text"
                    value={uploadTitle}
                    onChange={(e) => setUploadTitle(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F5B800] focus:border-transparent outline-none"
                    placeholder="Enter image title..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Category
                  </label>
                  <select
                    value={uploadCategory}
                    onChange={(e) => setUploadCategory(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F5B800] focus:border-transparent outline-none"
                  >
                    <option value="community">Community</option>
                    <option value="education">Education</option>
                    <option value="healthcare">Healthcare</option>
                    <option value="food">Food Support</option>
                    <option value="economic">Economic</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Alt Text (for accessibility)
                  </label>
                  <input
                    type="text"
                    value={uploadAlt}
                    onChange={(e) => setUploadAlt(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F5B800] focus:border-transparent outline-none"
                    placeholder="Describe the image..."
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setUploadModalOpen(false)}
                  className="flex-1 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-semibold transition-colors"
                  disabled={uploading}
                >
                  Cancel
                </button>
                <button
                  onClick={handleUploadImage}
                  disabled={uploading}
                  className="flex-1 px-6 py-3 bg-[#F5B800] hover:bg-[#032B45] text-white rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {uploading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Upload Image"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Add Archive Modal ── */}
      {uploadArchiveOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-6">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-navy-900 font-playfair">Add Event Archive</h2>
              <button
                onClick={() => setUploadArchiveOpen(false)}
                className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="p-6">
              {archiveError && (
                <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3 text-red-700">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <p className="text-sm font-medium">{archiveError}</p>
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Event Title *
                  </label>
                  <input
                    type="text"
                    value={archiveTitle}
                    onChange={(e) => setArchiveTitle(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F5B800] focus:border-transparent outline-none"
                    placeholder="e.g. Visit to Kioimbi Children's Home"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Event Date *
                  </label>
                  <input
                    type="text"
                    value={archiveDate}
                    onChange={(e) => setArchiveDate(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F5B800] focus:border-transparent outline-none"
                    placeholder="e.g. March 14, 2026"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    value={archiveDesc}
                    onChange={(e) => setArchiveDesc(e.target.value)}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F5B800] focus:border-transparent outline-none resize-none"
                    placeholder="Brief description of the event..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Google Drive URL *
                  </label>
                  <input
                    type="url"
                    value={archiveUrl}
                    onChange={(e) => setArchiveUrl(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F5B800] focus:border-transparent outline-none"
                    placeholder="https://drive.google.com/drive/folders/..."
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-8">
                <button
                  onClick={() => setUploadArchiveOpen(false)}
                  className="flex-1 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-semibold transition-colors"
                  disabled={archiveSaving}
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveArchive}
                  disabled={archiveSaving}
                  className="flex-1 px-6 py-3 bg-[#F5B800] hover:bg-[#032B45] text-white rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {archiveSaving ? <Loader2 className="w-5 h-5 animate-spin" /> : "Save Link"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
